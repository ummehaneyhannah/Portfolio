import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/sora";
import "./globals.css";
import { SITE_URL, profile } from "@/lib/content";

const description =
  "Portfolio of Umme Haney, a Machine Learning & NLP researcher and Computer Science and Telecommunication Engineering graduate from Noakhali Science and Technology University. Research in Bangla NLP, speech and cyber security; projects, skills and contact.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.name} | ${profile.title}`,
    template: `%s | ${profile.name}`,
  },
  description,
  keywords: [
    "Umme Haney",
    "Machine Learning",
    "NLP",
    "Bangla NLP",
    "Deep Learning",
    "Cyber Security",
    "DDoS detection",
    "Noakhali Science and Technology University",
    "CSTE",
    "portfolio",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: `${profile.name} | ${profile.title}`,
    description,
    siteName: `${profile.name} — Portfolio`,
    images: [{ url: "/profile.jpg", alt: `${profile.name}` }],
  },
  twitter: {
    card: "summary",
    title: `${profile.name} | ${profile.title}`,
    description,
    images: ["/profile.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#1a2f5a",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  email: `mailto:${profile.email}`,
  url: SITE_URL,
  image: `${SITE_URL}/profile.jpg`,
  alumniOf: { "@type": "CollegeOrUniversity", name: "Noakhali Science and Technology University" },
  address: { "@type": "PostalAddress", addressLocality: "Chittagong", addressCountry: "BD" },
  sameAs: [
    "https://www.linkedin.com/in/ummey-haney-463124344/",
    "https://github.com/ummehaneyhannah",
    "https://www.kaggle.com/ummeyhaney",
    "https://huggingface.co/Haneyhannah",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Apply the saved/system theme before first paint so there is no flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}`,
          }}
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-navy-800 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
