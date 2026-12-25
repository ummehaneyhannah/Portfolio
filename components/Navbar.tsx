"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Award, Code2, FlaskConical, FolderGit2, GraduationCap, Home, Mail } from "lucide-react";
import { profile, tabs, type TabId } from "@/lib/content";
import ThemeToggle from "./ThemeToggle";

const tabIcons: Record<TabId, React.ComponentType<{ className?: string }>> = {
  home: Home,
  education: GraduationCap,
  skills: Code2,
  research: FlaskConical,
  projects: FolderGit2,
  achievements: Award,
  contact: Mail,
};

export default function Navbar({ active, onSelect }: { active: TabId; onSelect: (id: TabId) => void }) {
  // keep the active tab visible in the scrollable tab row on small screens
  useEffect(() => {
    document.getElementById(`tab-${active}`)?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [active]);

  function onKeyDown(e: React.KeyboardEvent) {
    const i = tabs.findIndex((t) => t.id === active);
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    if (next < 0) return;
    e.preventDefault();
    const id = tabs[next].id;
    onSelect(id);
    requestAnimationFrame(() => document.getElementById(`tab-${id}`)?.focus());
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-peach-50/85 backdrop-blur">
      <div className="container-page flex flex-wrap items-center justify-between lg:flex-nowrap lg:gap-6">
        <a
          href="#home"
          className="order-1 flex h-16 items-center font-display text-lg font-bold tracking-tight text-navy-900"
        >
          {profile.name}
        </a>

        <div className="order-2 flex h-16 items-center lg:order-3">
          <ThemeToggle />
        </div>

        <nav
          aria-label="Sections"
          className="order-3 -mx-5 w-[calc(100%+2.5rem)] overflow-x-auto px-5 sm:-mx-8 sm:w-[calc(100%+4rem)] sm:px-8 lg:order-2 lg:mx-0 lg:w-auto lg:overflow-visible lg:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div role="tablist" aria-label="Portfolio sections" onKeyDown={onKeyDown} className="flex h-12 items-center gap-1 lg:h-16">
            {tabs.map((t) => {
              const selected = t.id === active;
              return (
                <button
                  key={t.id}
                  id={`tab-${t.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`panel-${t.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => onSelect(t.id)}
                  className={`relative flex items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition ${
                    selected ? "text-navy-900" : "text-slate-600 hover:text-navy-800"
                  }`}
                >
                  {(() => {
                    const Icon = tabIcons[t.id];
                    return <Icon className={`h-4 w-4 ${selected ? "text-accent-dark" : ""}`} />;
                  })()}
                  {t.label}
                  {selected && (
                    <motion.span
                      layoutId="tab-underline"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent"
                      transition={{ type: "spring", stiffness: 500, damping: 40 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </header>
  );
}
