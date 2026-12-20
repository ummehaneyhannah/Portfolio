"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { profile, references, socials } from "@/lib/content";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import SocialIcon from "../ui/SocialIcon";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (form.name.trim().length < 2) return setError("Please enter your name.");
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError("Please enter a valid email address.");
    if (form.message.trim().length < 10) return setError("Please write a message of at least 10 characters.");

    const subject = form.subject.trim() || `Portfolio enquiry from ${form.name.trim()}`;
    const body = `${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`;
    // Opens the visitor's own mail app addressed to the owner: no third-party service or API key needed.
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const input =
    "mt-1.5 w-full rounded-lg border border-slate-300 bg-transparent px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";

  return (
    <section id="contact" className="section">
      <div className="container-page">
        <SectionHeading eyebrow="Contact" title="Get in touch" subtitle="Open to lecturer, research and IT-sector opportunities. Send a message or reach out directly." />
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="space-y-6">
            <ul className="space-y-4 text-slate-700">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent-dark" aria-hidden="true" />
                <a href={`mailto:${profile.email}`} className="break-all font-medium hover:text-navy-900 hover:underline">
                  {profile.email}
                </a>
              </li>
              {profile.phones.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent-dark" aria-hidden="true" />
                  <a href={`tel:+88${p}`} className="font-medium hover:text-navy-900 hover:underline">
                    {p}
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent-dark" aria-hidden="true" />
                <span>{profile.location}</span>
              </li>
            </ul>

            <div className="flex flex-wrap gap-3">
              {socials.map((s) => (
                <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  <SocialIcon id={s.id} className="h-4 w-4" /> {s.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </div>

            <div className="card p-5">
              <h3 className="font-display text-base font-semibold text-navy-900">Academic references</h3>
              <ul className="mt-3 space-y-3 text-sm">
                {references.map((r) => (
                  <li key={r.name}>
                    <p className="font-medium text-navy-800">{r.name}</p>
                    <p className="text-slate-600">{r.position}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-slate-500">Referee contact details are available on request.</p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <form onSubmit={onSubmit} className="card space-y-4 p-6 sm:p-8" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium text-slate-700">
                  Name
                  <input className={input} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" required maxLength={80} />
                </label>
                <label className="block text-sm font-medium text-slate-700">
                  Email
                  <input type="email" className={input} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" required maxLength={120} />
                </label>
              </div>
              <label className="block text-sm font-medium text-slate-700">
                Subject <span className="font-normal text-slate-400">(optional)</span>
                <input className={input} value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} maxLength={120} />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Message
                <textarea className={`${input} min-h-[140px] resize-y`} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required maxLength={2000} />
              </label>
              {error && (
                <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950/50 dark:text-red-300">
                  {error}
                </p>
              )}
              {sent && !error && (
                <p role="status" className="rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
                  Your email app should open with the message ready to send. If nothing opened, write directly to {profile.email}.
                </p>
              )}
              <button type="submit" className="btn-primary w-full sm:w-auto">
                <Send className="h-4 w-4" aria-hidden="true" /> Send message
              </button>
              <p className="text-xs text-slate-500">
                This opens your own email app with the message addressed to {profile.name}, so nothing is stored on this website.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
