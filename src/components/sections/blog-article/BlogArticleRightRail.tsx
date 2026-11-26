import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { siteConfig } from "@/config/site";

interface BlogArticleRightRailProps {
  keyTakeaways: string[];
}

export function BlogArticleRightRail({ keyTakeaways }: BlogArticleRightRailProps) {
  return (
    <aside className="sticky top-24 hidden xl:flex xl:flex-col gap-6 self-start w-72 shrink-0">
      {/* Key Takeaways Card */}
      <div className="rounded-[1.375rem] border border-sky-soft/60 bg-white p-6 shadow-sm">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-muted">
          Key takeaways
        </p>

        <div className="mt-4 space-y-3.5">
          {keyTakeaways.map((takeaway, idx) => (
            <div key={takeaway} className="flex items-start gap-3">
              <span className="font-mono text-xs font-semibold text-brand">
                0{idx + 1}
              </span>
              <p className="font-sans text-xs leading-relaxed text-body">{takeaway}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Mini Demo CTA Card */}
      <div className="relative overflow-hidden rounded-[1.375rem] p-6 text-white bg-[radial-gradient(90%_70%_at_100%_0%,rgba(139,0,13,0.65),transparent_70%),linear-gradient(160deg,#0C0C12,#050507)] shadow-[0_1.5rem_3.125rem_-1.25rem_rgba(10,10,14,0.7)]">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-white/70">
          See it in your numbers
        </p>

        <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-white">
          Find out which of your finance work can run privately.
        </h3>

        <Link
          href={siteConfig.bookDemoHref}
          className="mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-brand px-5 font-sans text-xs font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-hover"
        >
          <span>Book a demo</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </aside>
  );
}
