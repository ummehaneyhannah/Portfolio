"use client";

import { useEffect, useState } from "react";

/** Types and erases a list of phrases. Shows the first phrase statically if the visitor prefers reduced motion. */
export default function Typewriter({ phrases, className }: { phrases: readonly string[]; className?: string }) {
  const [text, setText] = useState(phrases[0]);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    if (mq.matches) return;

    let i = 0;
    let n = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const full = phrases[i];
      if (!deleting) {
        n++;
        setText(full.slice(0, n));
        if (n === full.length) {
          deleting = true;
          timer = setTimeout(tick, 1800);
          return;
        }
        timer = setTimeout(tick, 55);
      } else {
        n--;
        setText(full.slice(0, n));
        if (n === 0) {
          deleting = false;
          i = (i + 1) % phrases.length;
          timer = setTimeout(tick, 350);
          return;
        }
        timer = setTimeout(tick, 28);
      }
    };

    n = 0;
    setText("");
    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, [phrases]);

  return (
    <span className={className} aria-hidden="true">
      {text}
      {!reduced && <span className="caret ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[0.2em] bg-accent" />}
    </span>
  );
}
