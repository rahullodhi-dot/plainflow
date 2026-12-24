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
      className="sticky top-25 hidden w-full self-start rounded-[1.375rem] border border-[#D6E6F4] bg-white p-4.5 lg:block"
    >
      <p className="mb-2.5 ml-0.5 font-mono text-xs tracking-[0.1em] text-muted uppercase">
        Contents
      </p>

      <ul className="space-y-0.5">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                className={`group flex gap-3 rounded-[0.625rem] px-2.5 py-2 text-sm leading-[1.35] transition-colors ${
                  isActive
                    ? "bg-[#FBEFF1] font-semibold text-brand"
                    : "text-[#52525B] hover:bg-panel hover:text-ink"
                }`}
              >
                <span
                  className={`flex-none font-mono text-[0.8125rem] transition-colors ${
                    isActive ? "text-brand" : "text-[#8A8A93] group-hover:text-ink"
                  }`}
                >
                  {item.num}
                </span>
                <span>{item.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
