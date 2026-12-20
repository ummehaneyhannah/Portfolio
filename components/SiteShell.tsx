"use client";

import { useCallback, useEffect, useState } from "react";
import Navbar from "./Navbar";
import { tabs, type TabId } from "@/lib/content";

function tabFromHash(hash: string): TabId | null {
  const id = hash.replace(/^#/, "");
  if (!id) return null;
  const match = tabs.find((t) => t.id === id || (t.sections as readonly string[]).includes(id));
  return match ? match.id : null;
}

/**
 * Shows one tab's content at a time. Every panel is still rendered in the HTML
 * (just hidden), so search engines and the chatbot knowledge stay complete.
 */
export default function SiteShell({
  panels,
  children,
}: {
  panels: Record<TabId, React.ReactNode>;
  children?: React.ReactNode;
}) {
  const [active, setActive] = useState<TabId>("home");

  const select = useCallback((id: TabId) => {
    setActive(id);
    try {
      window.history.pushState(null, "", `#${id}`);
    } catch {
      /* ignore */
    }
    window.scrollTo({ top: 0 });
  }, []);

  // open the right tab for deep links (/#research) and in-page anchors (#contact), incl. back/forward
  useEffect(() => {
    const apply = () => {
      const t = tabFromHash(window.location.hash);
      if (t) {
        setActive(t);
        window.scrollTo({ top: 0 });
      }
    };
    apply();
    window.addEventListener("hashchange", apply);
    window.addEventListener("popstate", apply);
    return () => {
      window.removeEventListener("hashchange", apply);
      window.removeEventListener("popstate", apply);
    };
  }, []);

  return (
    <>
      <Navbar active={active} onSelect={select} />
      <main id="main" className="pt-28 lg:pt-16">
        {tabs.map((t) => (
          <div
            key={t.id}
            id={`panel-${t.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${t.id}`}
            hidden={active !== t.id}
            className="tab-panel min-h-[75vh]"
          >
            {panels[t.id]}
          </div>
        ))}
      </main>
      {children}
    </>
  );
}
