import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { siteConfig } from "@/config/site";
import { newTabProps } from "@/lib/utils";

interface BlogArticleRightRailProps {
  keyTakeaways: string[];
  ctaTitle: string;
}

export function BlogArticleRightRail({ keyTakeaways, ctaTitle }: BlogArticleRightRailProps) {
  return (
    <aside className="sticky top-25 hidden w-full self-start xl:flex xl:flex-col xl:gap-5">
      {/* Key Takeaways Card */}
      <div className="rounded-[1.375rem] border border-[#D6E6F4] bg-white px-6.5 py-6">
        <p className="font-mono text-xs tracking-[0.1em] text-muted uppercase">
          Key takeaways
        </p>

        <div className="mt-3.5 space-y-3.5">
          {keyTakeaways.map((takeaway, idx) => (
            <div key={takeaway} className="flex items-start gap-3">
              <span className="flex-none font-mono text-[0.8125rem] text-brand">
                0{idx + 1}
              </span>
              <p className="font-sans text-[0.84375rem] leading-[1.5] text-body">{takeaway}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Mini Demo CTA Card */}
      <div className="relative overflow-hidden rounded-[1.375rem] bg-[radial-gradient(70%_100%_at_100%_0%,rgba(139,0,13,0.55),transparent_70%),linear-gradient(160deg,#0C0C12,#050507)] p-6.5 text-white shadow-[0_1.875rem_2.5rem_-1.5rem_rgba(10,10,11,0.5)]">
        <p className="font-mono text-xs tracking-[0.1em] text-white/70 uppercase">
          See it in your numbers
        </p>

        <h3 className="mt-3.5 font-display text-xl font-semibold leading-[1.3] text-white">
          {ctaTitle}
        </h3>

        <Link
          href={siteConfig.bookDemoHref}
          {...newTabProps(siteConfig.bookDemoHref)}
          className="mt-5 inline-flex h-11.5 items-center gap-2 rounded-full bg-brand px-5.5 font-sans text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-brand-hover"
        >
          <span>Book a demo</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </aside>
  );
}
