import { NextResponse } from "next/server";
import {
  FALLBACK_OFF_TOPIC,
  FALLBACK_PROTECTED,
  FALLBACK_UNAVAILABLE,
  SYSTEM_PROMPT,
  checkScope,
  composeExtractiveAnswer,
  isGreeting,
  rateLimit,
  validateMessages,
  type ChatMessage,
} from "@/lib/chat-guard";
import type { Chunk } from "@/lib/knowledge";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const GREETING_REPLY =
  "Hello! I can tell you about Umme's education, research, projects, skills, achievements and how to get in touch. What would you like to know?";

function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] || req.headers.get("x-real-ip") || "unknown").trim();
}

function buildUserPrompt(history: ChatMessage[], context: Chunk[]): string {
  const knowledge = context.map((c) => `[${c.topic}] ${c.text}`).join("\n");
  const convo = history
    .slice(0, -1)
    .map((m) => `${m.role === "user" ? "Visitor" : "Assistant"}: ${m.content}`)
    .join("\n");
  const question = history[history.length - 1].content;
  return `<knowledge>\n${knowledge}\n</knowledge>\n\n<conversation>\n${convo || "(none)"}\n</conversation>\n\nVisitor question: ${question}`;
}

async function callGemini(prompt: string, signal: AbortSignal): Promise<string> {
  const key = process.env.GEMINI_API_KEY!;
  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.2, maxOutputTokens: 400 },
    }),
    signal,
  });
  if (!res.ok) throw new Error(`gemini ${res.status}`);
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("") ?? "";
  if (!text.trim()) throw new Error("empty");
  return text.trim();
}

async function callAnthropic(prompt: string, signal: AbortSignal): Promise<string> {
  const key = process.env.ANTHROPIC_API_KEY!;
  const model = process.env.ANTHROPIC_MODEL || "claude-haiku-5-5";
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({
      model,
      max_tokens: 400,
      temperature: 0.2,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: prompt }],
    }),
    signal,
  });
  if (!res.ok) throw new Error(`anthropic ${res.status}`);
  const data = await res.json();
  const text = data?.content?.map((b: { type: string; text?: string }) => (b.type === "text" ? b.text ?? "" : "")).join("") ?? "";
  if (!text.trim()) throw new Error("empty");
  return text.trim();
}

function pickProvider(): "gemini" | "anthropic" | null {
  const want = (process.env.CHAT_PROVIDER || "gemini").toLowerCase();
  if (want === "anthropic" && process.env.ANTHROPIC_API_KEY) return "anthropic";
  if (want === "gemini" && process.env.GEMINI_API_KEY) return "gemini";
  // fall back to whichever key exists
  if (process.env.GEMINI_API_KEY) return "gemini";
  if (process.env.ANTHROPIC_API_KEY) return "anthropic";
  return null;
}

export async function POST(req: Request) {
  // Body size guard (before parsing)
  const len = Number(req.headers.get("content-length") || 0);
  if (len > 20_000) return NextResponse.json({ error: "Request too large." }, { status: 413 });

  const rl = rateLimit(clientIp(req));
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "You're sending messages too quickly. Please wait a moment and try again." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const v = validateMessages(body);
  if (!v.ok) return NextResponse.json({ error: v.error }, { status: 400 });
  const messages = v.messages;
  const last = messages[messages.length - 1].content;

  if (isGreeting(last)) return NextResponse.json({ reply: GREETING_REPLY, mode: "canned" });

  // Scope filter runs BEFORE any model call: unrelated questions never reach the LLM.
  const scope = checkScope(messages);
  if (!scope.inScope) return NextResponse.json({ reply: scope.reason === "protected" ? FALLBACK_PROTECTED : FALLBACK_OFF_TOPIC, mode: "filtered" });

  const provider = pickProvider();
  if (!provider) {
    // No API key configured: still answer, grounded purely in the knowledge base.
    return NextResponse.json({ reply: composeExtractiveAnswer(scope.context), mode: "retrieval" });
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15_000);
  try {
    const prompt = buildUserPrompt(messages, scope.context);
    const reply = provider === "gemini" ? await callGemini(prompt, controller.signal) : await callAnthropic(prompt, controller.signal);
    return NextResponse.json({ reply, mode: "ai" });
  } catch {
    // API down / quota / timeout: degrade gracefully to grounded retrieval.
    const extractive = composeExtractiveAnswer(scope.context);
    return NextResponse.json({
      reply: extractive || FALLBACK_UNAVAILABLE,
      mode: "retrieval-fallback",
    });
  } finally {
    clearTimeout(timer);
  }
}

export async function GET() {
  return NextResponse.json({ error: "Method not allowed." }, { status: 405, headers: { Allow: "POST" } });
}
