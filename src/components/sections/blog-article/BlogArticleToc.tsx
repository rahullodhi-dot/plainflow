"use client";

import { useEffect, useState } from "react";

interface TocItem {
  id: string;
  num: string;
  label: string;
}

interface BlogArticleTocProps {
  items: TocItem[];
}

export function BlogArticleToc({ items }: BlogArticleTocProps) {
  const [activeId, setActiveId] = useState(items[0]?.id || "s1");

  useEffect(() => {
    const handleScroll = () => {
      // Find the last section whose top is above the threshold
      for (let i = items.length - 1; i >= 0; i--) {
        const el = document.getElementById(items[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            setActiveId(items[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [items]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <nav
      aria-label="Table of contents"
      className="sticky top-24 hidden lg:block self-start w-64 shrink-0 rounded-[1.375rem] border border-sky-soft/60 bg-white p-6 shadow-sm"
    >
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-muted">
        Contents
      </p>

      <ul className="mt-4 space-y-2.5">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                className={`group flex items-start gap-3 rounded-lg px-2.5 py-1.5 text-xs transition-all ${
                  isActive
                    ? "bg-brand/5 font-semibold text-brand"
                    : "text-body hover:bg-slate-50 hover:text-ink"
                }`}
              >
                <span
                  className={`font-mono transition-colors ${
                    isActive ? "text-brand" : "text-muted group-hover:text-ink"
                  }`}
                >
                  {item.num}
                </span>
                <span className="leading-snug">{item.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
