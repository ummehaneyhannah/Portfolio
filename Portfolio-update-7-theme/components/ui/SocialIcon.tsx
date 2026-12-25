import { Github, Linkedin, Mail } from "lucide-react";

function KaggleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.825 23.859c-.022.092-.117.141-.281.141h-3.139c-.187 0-.351-.082-.492-.248l-5.178-6.589-1.448 1.374v5.111c0 .235-.117.352-.351.352H5.505c-.236 0-.354-.117-.354-.352V.353c0-.233.118-.353.354-.353h2.431c.234 0 .351.12.351.353v14.343l6.203-6.272c.165-.165.33-.246.495-.246h3.239c.144 0 .236.06.281.18.046.149.034.255-.036.315l-6.555 6.344 6.836 8.507c.095.104.117.208.07.358" />
    </svg>
  );
}

/** Simple smiley glyph used for the Hugging Face profile link. */
function HuggingFaceIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M8.5 15c.9 1.2 2.1 1.8 3.5 1.8s2.6-.6 3.5-1.8" />
      <circle cx="9" cy="10" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="15" cy="10" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function SocialIcon({ id, className = "h-5 w-5" }: { id: string; className?: string }) {
  switch (id) {
    case "linkedin":
      return <Linkedin className={className} aria-hidden="true" />;
    case "github":
      return <Github className={className} aria-hidden="true" />;
    case "kaggle":
      return <KaggleIcon className={className} />;
    case "huggingface":
      return <HuggingFaceIcon className={className} />;
    default:
      return <Mail className={className} aria-hidden="true" />;
  }
}
