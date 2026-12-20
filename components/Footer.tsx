import { profile, socials } from "@/lib/content";
import SocialIcon from "./ui/SocialIcon";

export default function Footer() {
  return (
    <footer className="border-t border-navy-900 bg-navy-950 text-navy-200">
      <div className="container-page flex flex-col items-center justify-between gap-5 py-10 text-center sm:flex-row sm:text-left">
        <div>
          <p className="font-display text-lg font-semibold text-white">{profile.name}</p>
          <p className="text-sm text-navy-300">{profile.title}</p>
        </div>
        <div className="flex items-center gap-3">
          {socials.map((s) => (
            <a
              key={s.id}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${s.label} profile (opens in a new tab)`}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-navy-700 text-navy-200 transition hover:border-accent hover:text-white"
            >
              <SocialIcon id={s.id} />
            </a>
          ))}
        </div>
        <p className="text-xs text-navy-400">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
