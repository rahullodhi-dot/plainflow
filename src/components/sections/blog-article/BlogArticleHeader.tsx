"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Copy } from "lucide-react";

import type { BlogAuthor } from "@/types";

interface BlogArticleHeaderProps {
  category: string;
  title: string;
  subtitle?: string;
  date: string;
  updatedDate?: string;
  readTime: string;
  author: BlogAuthor;
}

export function BlogArticleHeader({
  category,
  title,
  subtitle,
  date,
  updatedDate,
  readTime,
  author,
}: BlogArticleHeaderProps) {
  const [copied, setCopied] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const totalHeight =
            document.documentElement.scrollHeight - window.innerHeight;
          const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
          setScrollProgress(Math.min(100, Math.max(0, progress)));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard?.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <>
      {/* Top Reading Progress Bar (Fixed) */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-sky-soft to-sky shadow-[0_0_12px_rgba(221,43,76,0.5)] transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header className="bg-white pt-10 pb-10 sm:pt-14 sm:pb-12">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
          {/* Breadcrumbs matching prototype: "← Blog / AI strategy" */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2.5 font-sans text-xs sm:text-sm">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 font-medium text-muted transition-colors hover:text-ink"
            >
              <span aria-hidden="true">←</span>
              <span>Blog</span>
            </Link>
            <span aria-hidden="true" className="text-[#C4C4CA]">/</span>
            <span className="font-semibold text-brand">{category}</span>
          </nav>

          {/* Article Main Headline */}
          <div className="mt-6 max-w-[62.5rem]">
            <h1 className="font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[3.75rem]">
              {title}
            </h1>

            {subtitle && (
              <p className="mt-6 max-w-[47.5rem] font-sans text-lg leading-relaxed text-body sm:text-xl">
                {subtitle}
              </p>
            )}
          </div>

          {/* Author, Date & Social Share Row */}
          <div className="mt-9 flex flex-wrap items-center justify-between gap-6 border-y border-sky-soft/60 py-5">
            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              {author.avatar ? (
                <Image
                  src={author.avatar}
                  alt={author.name}
                  width={52}
                  height={52}
                  className="h-13 w-13 rounded-full object-cover object-[50%_20%] shadow-[0_0_0_2px_#fff,0_0_0_3px_#E4E4E7]"
                />
              ) : (
                <div className="flex h-13 w-13 items-center justify-center rounded-full bg-brand font-mono text-sm font-semibold text-white">
                  {author.initials || "PF"}
                </div>
              )}
              <div>
                <p className="font-sans text-base font-semibold text-ink">
                  {/* Authors with their own page get a link to it */}
                  {author.profileHref ? (
                    <Link href={author.profileHref} className="transition-colors hover:text-brand">
                      {author.name}
                    </Link>
                  ) : (
                    author.name
                  )}
                </p>
                <p className="font-sans text-xs sm:text-sm text-muted">{author.role}</p>
              </div>

              {/* Vertical divider */}
              <span aria-hidden="true" className="hidden sm:block h-9 w-px bg-[#E4E4E7] mx-2" />

              <p className="flex flex-wrap items-center gap-4 font-mono text-xs sm:text-[0.8125rem] text-muted">
                <span>Published {date}</span>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <span className="font-medium text-ink">Updated {updatedDate ?? date}</span>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <span>{readTime}</span>
              </p>
            </div>

            {/* Social Share Buttons */}
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-muted mr-1.5">
                Share
              </span>

              {/* Copy Link */}
              <button
                type="button"
                onClick={handleCopyLink}
                aria-label="Copy link"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCDCE0] bg-white text-ink shadow-sm transition-all hover:border-brand hover:text-brand"
              >
                <Copy className="h-4 w-4" />
              </button>

              {/* LinkedIn Share */}
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCDCE0] bg-white text-ink shadow-sm transition-all hover:border-brand hover:text-brand"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.3-.02-2.95-1.8-2.95-1.8 0-2.07 1.4-2.07 2.86V21H9z" />
                </svg>
              </a>

              {/* X / Twitter Share */}
              <a
                href="https://x.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on X"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCDCE0] bg-white text-ink shadow-sm transition-all hover:border-brand hover:text-brand"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.7 3h3.1l-6.8 7.8L22 21h-6.3l-4.9-6.4L5.2 21H2.1l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.5 4.7H5.7z" />
                </svg>
              </a>

              {/* Copied Feedback */}
              {copied && (
                <span className="ml-1.5 flex items-center gap-1 font-mono text-xs font-semibold text-success">
                  <Check className="h-3 w-3 stroke-[3]" />
                  <span>Link copied</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
