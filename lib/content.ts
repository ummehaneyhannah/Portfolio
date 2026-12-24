/**
 * Single source of truth for every fact on the site AND in the chatbot.
 * Everything here comes from the CV (Haney_CV.pdf) or from links/phones the
 * owner supplied in chat. Do not add anything that is not verified.
 */

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://umme-haney.vercel.app";

export const profile = {
  name: "Umme Haney",
  title: "Machine Learning & NLP Researcher",
  location: "Halishahar, Chittagong, Bangladesh",
  email: "hannahlorin26@gmail.com",
  phones: ["01862999153", "01537475863"],
  tagline:
    "Computer Science and Telecommunication Engineering graduate focused on Machine Learning, Deep Learning, NLP, Computer Vision and Cyber Security.",
  intro:
    "I build end-to-end AI systems, from transformer-based NLP models to multilingual claim verification, and I am looking to apply my research and practical AI/ML skills in a challenging role within Bangladesh's IT sector.",
  /** Phrases for the hero typing animation. Every one is drawn from the CV. */
  roles: [
    "Machine Learning & NLP Researcher",
    "Bangla NLP & Speech Recognition",
    "Explainable ML for Cyber Security",
    "Building End-to-End AI Systems",
  ],
  cvFile: "/Umme-Haney-CV.pdf",
  photo: "/profile.jpg",
};

export const links = {
  linkedin: "https://www.linkedin.com/in/ummey-haney-463124344/",
  github: "https://github.com/ummehaneyhannah",
  kaggle: "https://www.kaggle.com/ummeyhaney",
  huggingface: "https://huggingface.co/Haneyhannah",
  deepquery: "https://deepquery-mu.vercel.app/",
  sentimentRepo: "https://github.com/ummehaneyhannah/nlp-sentiment-analysis",
};

export const careerObjective =
  "Computer Science and Telecommunication Engineering graduate with a strong focus on Machine Learning, Deep Learning, NLP, Computer Vision, and Cyber Security. Experienced in building end-to-end AI systems including transformer-based NLP models and multilingual claim verification systems. Seeking to apply research and practical AI/ML skills in a challenging role within Bangladesh's IT sector.";

export const about = [
  "I hold a BSc (Engg.) in Computer Science and Telecommunication Engineering from Noakhali Science and Technology University (2022–2026), with a CGPA of 3.53 / 4.00.",
  "My work sits at the intersection of machine learning and language: I fine-tune and compare transformer models, build retrieval-augmented and agent-based systems, and study low-resource Bangla NLP and speech. My undergraduate thesis applies explainable machine learning to DDoS attack detection.",
  "Alongside research, I take part in national-level datathons and competitions and regularly work through Kaggle problems covering exploratory data analysis, feature engineering and model building.",
];

export const researchInterests = [
  "Machine Learning",
  "Deep Learning",
  "Natural Language Processing",
  "Computer Vision",
  "Cyber Security",
];

export type EducationItem = {
  degree: string;
  level: string;
  institution: string;
  department?: string;
  period: string;
  result: string;
  kind: "university" | "school";
  /** official website, only where it was verified */
  url?: string;
  /** optional: put a logo/photo in /public and set e.g. "/institutes/nstu.png" */
  logo?: string;
};

/** Newest first (the Education section displays them oldest to newest). */
export const education: EducationItem[] = [
  {
    degree: "BSc (Engg.) in Computer Science and Telecommunication Engineering",
    level: "BSc (Engg.) in CSTE",
    institution: "Noakhali Science and Technology University",
    department: "Department of Computer Science and Telecommunication Engineering (CSTE)",
    period: "2022–2026",
    result: "CGPA: 3.53 / 4.00",
    kind: "university",
    url: "https://nstu.edu.bd/",
  },
  {
    degree: "Higher Secondary Certificate (H.S.C)",
    level: "HSC · Science",
    institution: "Govt. Hazi Muhammad Mohsin College, Chittagong",
    period: "2020",
    result: "GPA: 5.00 / 5.00",
    kind: "school",
    url: "https://www.mohsincollege.edu.bd/bn",
  },
  {
    degree: "Secondary School Certificate (S.S.C)",
    level: "SSC · Science",
    institution: "J.B. High School",
    period: "2018",
    result: "GPA: 5.00 / 5.00",
    kind: "school",
    url: "https://jbhighschool.edu.bd/",
  },
];

export const skills = [
  { category: "Programming", items: ["C++", "Java", "C", "Python"] },
  {
    category: "Machine Learning & Deep Learning",
    items: ["Scikit-learn", "PyTorch", "TensorFlow", "Pandas", "NumPy", "Matplotlib"],
  },
  { category: "NLP & Speech", items: ["Hugging Face / Transformers", "Whisper", "Wav2Vec2"] },
  { category: "Deployment & Web", items: ["Streamlit", "FastAPI"] },
  { category: "Database", items: ["MySQL"] },
  { category: "Tools", items: ["Git", "GitHub", "VS Code", "Google Colab", "Jupyter Notebook"] },
];

export const datathonSkills = [
  "Participated in national-level datathons and competitions",
  "Solved numerous Kaggle problems: EDA, feature engineering and model building",
];

export type ProjectItem = {
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  featured: boolean;
  links: { label: string; href: string; kind: "demo" | "github" }[];
};

export const projects: ProjectItem[] = [
  {
    title: "DeepQuery — An AI Research Agent",
    tagline: "LLM agent · web search · multimodal",
    description:
      "An AI-powered research agent that searches the web and reads full source content to give source-grounded answers. It can generate images from text prompts, and it reads and summarizes uploaded PDFs with page-level citations.",
    tech: ["LLM Agent", "Web Search", "Multimodal"],
    featured: true,
    links: [{ label: "Live demo", href: links.deepquery, kind: "demo" }],
  },
  {
    title: "Movie Review Sentiment Analysis",
    tagline: "NLP · DistilBERT · Streamlit",
    description:
      "A sentiment analysis system that classifies movie reviews as Positive or Negative. It compares a TF-IDF + Logistic Regression baseline with a fine-tuned DistilBERT transformer, and is deployed as an interactive Streamlit demo.",
    tech: ["NLP", "DistilBERT", "Streamlit", "TF-IDF", "Logistic Regression"],
    featured: true,
    links: [{ label: "GitHub repository", href: links.sentimentRepo, kind: "github" }],
  },
  {
    title: "Analyzing Customer Support Calls",
    tagline: "DataCamp guided project · NLP · text analytics",
    description:
      "A DataCamp guided project analyzing customer support call transcripts to extract insights using text analytics and NLP techniques.",
    tech: ["NLP", "Text Analytics"],
    featured: false,
    links: [],
  },
];

export type ResearchStatus = "Accepted" | "Under Review" | "Ongoing";

export type ResearchItem = {
  title: string;
  status: ResearchStatus;
  venue?: string;
  kind: string;
  summary: string;
  tech: string[];
  highlight?: string;
  /** which animated method diagram to show beside the item */
  visual: "dialect" | "coping" | "ddos";
  /** optional: a real figure from the paper (put it in /public and set e.g. "/research/ddos.png") */
  image?: string;
  imageAlt?: string;
};

export const research: ResearchItem[] = [
  {
    title: "Wav2Vec2–Whisper Attention Fusion for Leakage-Aware Regional Bangla Dialect Classification",
    status: "Accepted",
    venue: "29th IEEE ICCIT 2026",
    kind: "Conference paper",
    summary:
      "Classifies five regional Bangla dialects (Barishal, Chittagong, Noakhali, Rangpur, Sylhet) from speech. Compares MFCC with SVM and XGBoost, Wav2Vec2-XLSR-53 with an MLP, and Wav2Vec2–MFCC fusion against a proposed Wav2Vec2–Whisper attention-pooling fusion, evaluated on 6,645 cleaned recordings with both a stratified random split and a category-level hard split.",
    tech: ["Wav2Vec2", "Whisper", "Attention Pooling", "MFCC", "Dialect Classification", "Bangla"],
    highlight:
      "94.88% accuracy with Wav2Vec2–MFCC fusion (random split). Proposed model: 76.14% accuracy and 0.7614 macro-F1 on the harder category-level split.",
    image: "/research/dialect-architecture.png",
    imageAlt: "Architecture of the proposed Wav2Vec2–Whisper attention-pooling fusion model for five-class dialect prediction.",
    visual: "dialect",
  },
  {
    title: "Coping-Strategy Classification in Bangla Text with Fine-Tuned Transformers and Retrieval-Augmented LLMs",
    status: "Under Review",
    kind: "Manuscript",
    summary:
      "A Bangla text classification framework that identifies coping strategies (Problem-Focused, Avoidant, Social Support, Spiritual/Relaxation) in social-media posts from the BN-Cope dataset. It compares TF-IDF classical ML baselines, fine-tuned transformers (BanglaBERT, Bangla-BERT-base, XLM-RoBERTa) and retrieval-augmented LLMs on one shared 859-post test set.",
    tech: ["BanglaBERT", "Bangla-BERT-base", "XLM-RoBERTa", "TF-IDF", "RAG", "LLMs"],
    highlight:
      "Best fine-tuned model: BanglaBERT (81.10% accuracy). Best overall: Claude Haiku 5.5 with retrieval-augmented prompting (86.73% accuracy, 86.79 macro-F1).",
    image: "/research/coping-method.png",
    imageAlt: "Overall methodological process: BN-Cope dataset split into a classical ML plus transformer branch and a retrieval-augmented LLM branch, evaluated on the same 859-post test set.",
    visual: "coping",
  },
  {
    title: "ML-Based DDoS Attack Detection and Prediction",
    status: "Ongoing",
    kind: "Undergraduate thesis",
    summary:
      "An explainable DDoS detection framework on UNSW-NB15. Binary African Buffalo Optimization (ABO) selects 38 of 42 features, SMOTE-ENN balances the training data, and a validation-tuned LightGBM–TabNN blend makes the decision. SHAP evidence and behavioural context are passed to an LLM to produce short natural-language explanations.",
    tech: ["African Buffalo Optimization", "LightGBM", "TabNN", "SMOTE-ENN", "SHAP", "LLM Explanations", "UNSW-NB15"],
    highlight: "On the unseen test set: 97.80% accuracy, 0.8014 F1 and 0.7984 MCC, detecting 92.9% of attacks.",
    image: "/research/ddos-architecture.png",
    imageAlt: "Architecture of the LightGBM–TabNN blend with SHAP, behavioural context and LLM explanation layer.",
    visual: "ddos",
  },
];

export const achievements = [
  {
    title: "AI Hackathon — DUET CSE Carnival 2026",
    detail: "Participant · Dhaka University of Engineering & Technology (DUET), Gazipur · 27 June 2026",
    type: "Hackathon",
  },
  {
    title: "National-level datathons & competitions",
    detail: "Participated in national-level datathons and competitions.",
    type: "Datathon",
  },
  {
    title: "Kaggle problem solving",
    detail: "Solved numerous Kaggle problems covering EDA, feature engineering and model building.",
    type: "Data science",
  },
];

export const certificates = [
  { title: "Introduction to Deep Learning with PyTorch", issuer: "DataCamp", detail: "4 hours · September 2026" },
  { title: "AI Hackathon Participation Certificate", issuer: "DUET CSE Carnival 2026", detail: "Dhaka University of Engineering & Technology" },
];

export const extracurricular = [
  { role: "Executive Member", org: "CSTE Club of NSTU", period: "2023–2024" },
  { role: "General Member", org: "NSTU Debating Society", period: "2022–2023" },
];

/**
 * The CV lists no paid employment. This section is built only from the
 * research, leadership and club roles that appear in the CV.
 */
export const experience = [
  {
    role: "Undergraduate Thesis Researcher",
    org: "Dept. of CSTE, Noakhali Science and Technology University",
    period: "Ongoing",
    detail: "ML-based DDoS attack detection and prediction on the UNSW-NB15 benchmark with a stacking ensemble and SHAP explainability.",
  },
  {
    role: "Researcher — Bangla NLP and Speech",
    org: "Academic research projects",
    period: "ICCIT 2026 · Under review",
    detail:
      "Regional Bangla dialect speech recognition/classification (accepted, 29th IEEE ICCIT 2026) and coping-strategy classification in Bangla text (under review).",
  },
  {
    role: "Executive Member",
    org: "CSTE Club of NSTU",
    period: "2023–2024",
    detail: "Executive committee member of the department club.",
  },
  {
    role: "General Member",
    org: "NSTU Debating Society",
    period: "2022–2023",
    detail: "Member of the university debating society.",
  },
];

export const references = [
  { name: "Dr. Fateha Khanam Bappee", position: "Associate Professor, Dept. of CSTE, NSTU, Noakhali-3814" },
  { name: "Mr. A.R.M Mahmudul Hasan Rana", position: "Assistant Professor, Dept. of CSTE, NSTU, Noakhali-3814" },
];

export const socials = [
  { id: "linkedin", label: "LinkedIn", href: links.linkedin },
  { id: "github", label: "GitHub", href: links.github },
  { id: "kaggle", label: "Kaggle", href: links.kaggle },
  { id: "huggingface", label: "Hugging Face", href: links.huggingface },
] as const;

/**
 * The site is tab-based: each tab shows one or more sections.
 * `sections` lists the section ids inside the tab, so old links like
 * "#publications" still open the right tab.
 */
export const tabs = [
  { id: "home", label: "Home", sections: ["top", "about"] },
  { id: "education", label: "Education", sections: ["education"] },
  { id: "skills", label: "Skills", sections: ["skills"] },
  { id: "research", label: "Research", sections: ["research", "publications"] },
  { id: "projects", label: "Projects", sections: ["projects"] },
  { id: "achievements", label: "Achievements", sections: ["achievements", "experience"] },
  { id: "contact", label: "Contact", sections: ["contact"] },
] as const;

export type TabId = (typeof tabs)[number]["id"];
