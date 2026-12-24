import {
  about,
  achievements,
  careerObjective,
  certificates,
  datathonSkills,
  education,
  experience,
  extracurricular,
  links,
  profile,
  projects,
  references,
  research,
  researchInterests,
  skills,
} from "./content";

export type Chunk = { id: string; topic: string; text: string; keywords: string[] };

/**
 * The chatbot's ENTIRE knowledge base. It is generated from lib/content.ts so
 * the website and the chatbot can never disagree.
 */
export function buildKnowledgeBase(): Chunk[] {
  const chunks: Chunk[] = [];

  chunks.push({
    id: "overview",
    topic: "Overview",
    keywords: ["who", "name", "about", "overview", "introduce", "summary", "profile", "owner", "title", "designation"],
    text: `${profile.name} is a ${profile.title} based in ${profile.location}. ${profile.tagline} ${profile.intro}`,
  });

  chunks.push({
    id: "career",
    topic: "Career objective",
    keywords: ["career", "objective", "goal", "goals", "interest", "interests", "looking", "seeking", "job", "role", "future", "plans", "hire", "hiring", "lecturer", "work"],
    text: `Career objective: ${careerObjective}`,
  });

  chunks.push({
    id: "bio",
    topic: "Background",
    keywords: ["background", "bio", "biography", "about", "story", "focus"],
    text: about.join(" "),
  });

  chunks.push({
    id: "research-interests",
    topic: "Research interests",
    keywords: ["research", "interest", "interests", "field", "areas", "topics", "focus"],
    text: `Research interests: ${researchInterests.join(", ")}.`,
  });

  education.forEach((e, i) => {
    chunks.push({
      id: `edu-${i}`,
      topic: "Education",
      keywords: ["education", "educational", "degree", "university", "college", "school", "study", "studied", "cgpa", "gpa", "grade", "graduate", "graduated", "bsc", "hsc", "ssc", "academic", "qualification", "qualifications", "result", "results", "noakhali", "nstu", "department"],
      text: `${e.degree}, ${e.institution}${e.department ? `, ${e.department}` : ""} (${e.period}). ${e.result}.${e.url ? ` Institution website: ${e.url}` : ""}`,
    });
  });

  skills.forEach((s, i) => {
    chunks.push({
      id: `skill-${i}`,
      topic: "Technical skills",
      keywords: ["skill", "skills", "technical", "technology", "technologies", "tools", "programming", "languages", "language", "frameworks", "libraries", "stack", "know", "proficient", "tech", ...s.items.map((x) => x.toLowerCase())],
      text: `Skills — ${s.category}: ${s.items.join(", ")}.`,
    });
  });

  chunks.push({
    id: "datathon-skills",
    topic: "Datathon skills",
    keywords: ["datathon", "kaggle", "competition", "competitions", "eda", "feature", "engineering", "data", "science", "analysis"],
    text: `Datathon skills: ${datathonSkills.join("; ")}. Kaggle profile: ${links.kaggle}`,
  });

  projects.forEach((p, i) => {
    const linkText = p.links.length ? ` Links: ${p.links.map((l) => `${l.label} ${l.href}`).join("; ")}.` : " No public link is listed for this project.";
    chunks.push({
      id: `project-${i}`,
      topic: "Projects",
      keywords: ["project", "projects", "built", "build", "developed", "portfolio", "github", "demo", "app", "application", ...p.title.toLowerCase().split(/\W+/).filter(Boolean), ...p.tech.map((t) => t.toLowerCase())],
      text: `Project: ${p.title} (${p.tagline}). ${p.description} Technologies: ${p.tech.join(", ")}.${linkText}`,
    });
  });

  research.forEach((r, i) => {
    chunks.push({
      id: `research-${i}`,
      topic: "Research and publications",
      keywords: ["research", "publication", "publications", "paper", "papers", "published", "publish", "conference", "journal", "manuscript", "thesis", "iccit", "ieee", "review", "accepted", "submitted", "ongoing", "dialect", "speech", "bangla", "coping", "ddos", "attack", "cyber", "security", "shap", "banglabert", "f1", ...r.title.toLowerCase().split(/\W+/).filter((w) => w.length > 3)],
      text: `${r.kind}: "${r.title}". Status: ${r.status}${r.venue ? ` (${r.venue})` : ""}. ${r.summary} Technologies: ${r.tech.join(", ")}.${r.highlight ? ` Result: ${r.highlight}` : ""}`,
    });
  });

  chunks.push({
    id: "publication-status",
    topic: "Publication status summary",
    keywords: ["publication", "publications", "published", "paper", "papers", "publish", "journal", "conference", "research", "status"],
    text: "Publication status summary: no paper is listed as already published. One paper is Accepted (Regional Bangla Dialect Speech Recognition/Classification, 29th IEEE ICCIT 2026). One manuscript is Under Review (Coping-Strategy Classification in Bangla Text). The undergraduate thesis on DDoS detection is Ongoing.",
  });

  achievements.forEach((a, i) => {
    chunks.push({
      id: `ach-${i}`,
      topic: "Achievements",
      keywords: ["achievement", "achievements", "award", "awards", "hackathon", "datathon", "competition", "competitions", "participated", "duet", "carnival", "kaggle"],
      text: `${a.title}: ${a.detail}`,
    });
  });

  chunks.push({
    id: "certificates",
    topic: "Certificates",
    keywords: ["certificate", "certificates", "certification", "certifications", "course", "courses", "datacamp", "pytorch", "deep", "learning"],
    text: `Certificates: ${certificates.map((c) => `${c.title} — ${c.issuer} (${c.detail})`).join("; ")}.`,
  });

  chunks.push({
    id: "extracurricular",
    topic: "Extracurricular activities",
    keywords: ["extracurricular", "extra", "curricular", "club", "clubs", "debate", "debating", "leadership", "volunteer", "volunteering", "mentoring", "activities", "member", "executive", "cste"],
    text: `Extracurricular activities: ${extracurricular.map((x) => `${x.role}, ${x.org} (${x.period})`).join("; ")}. The CV does not list volunteering or mentoring roles.`,
  });

  chunks.push({
    id: "experience",
    topic: "Experience",
    keywords: ["experience", "work", "worked", "job", "jobs", "employment", "internship", "intern", "professional", "teaching", "taught", "company", "career"],
    text: `Experience: the CV lists no paid employment, internships or teaching roles. Research and academic experience: ${experience.map((x) => `${x.role} — ${x.org} (${x.period})`).join("; ")}.`,
  });

  chunks.push({
    id: "contact",
    topic: "Contact",
    keywords: ["contact", "email", "mail", "phone", "call", "number", "reach", "linkedin", "github", "kaggle", "social", "links", "link", "profile", "profiles", "huggingface", "hugging", "face", "address", "location", "live", "based", "where", "cv", "resume", "download"],
    text: `Contact: email ${profile.email}; phone ${profile.phones.join(" or ")}; location ${profile.location}. LinkedIn: ${links.linkedin} · GitHub: ${links.github} · Kaggle: ${links.kaggle} · Hugging Face: ${links.huggingface}. The CV can be downloaded from the Home section of this website.`,
  });

  chunks.push({
    id: "references",
    topic: "References",
    keywords: ["reference", "references", "referee", "referees", "supervisor", "advisor", "recommend", "recommendation", "professor"],
    text: `Referees named in the CV: ${references.map((r) => `${r.name} (${r.position})`).join("; ")}. Their contact details are not published here; please use the contact section to request them.`,
  });

  return chunks;
}
