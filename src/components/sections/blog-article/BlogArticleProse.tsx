import Image from "next/image";
import { Check, ChevronDown } from "lucide-react";

import type { BlogArticleDetail } from "@/types";

interface BlogArticleProseProps {
  detail: BlogArticleDetail;
}

export function BlogArticleProse({ detail }: BlogArticleProseProps) {
  const {
    shortAnswer,
    leadParagraphs,
    sections,
    faqs,
    sources,
    sourcesCheckedDate,
    tags,
    authorBio,
  } = detail;

  return (
    <article className="prose prose-slate max-w-none flex-1 text-ink">
      {/* 1. "The short answer" Callout Box */}
      <div className="rounded-[1.375rem] border border-sky-soft/80 bg-[#F7F7F8] p-6 sm:p-8 shadow-sm">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-sky-dark">
          The short answer
        </p>
        <p className="mt-3 font-sans text-base leading-relaxed text-body sm:text-[1.0625rem]">
          <strong className="font-semibold text-ink">{shortAnswer.question}</strong>{" "}
          {shortAnswer.answer}
        </p>
      </div>

      {/* 2. Lead Paragraphs */}
      <div className="mt-8 space-y-4 font-sans text-lg leading-relaxed text-body sm:text-xl">
        {leadParagraphs.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      {/* Section 01: Do benchmark scores matter? */}
      {sections[0] && (
        <div className="mt-12">
          <h2 id={sections[0].id} className="scroll-mt-24 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            <span className="font-mono text-brand mr-3">{sections[0].num}</span>
            {sections[0].title}
          </h2>
          <div className="mt-4 space-y-4 font-sans text-base leading-relaxed text-body sm:text-lg">
            {sections[0].paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      )}

      {/* Section 02: How much AI work do open-weight models handle now? */}
      {sections[1] && (
        <div className="mt-12">
          <h2 id={sections[1].id} className="scroll-mt-24 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            <span className="font-mono text-brand mr-3">{sections[1].num}</span>
            {sections[1].title}
          </h2>
          <div className="mt-4 space-y-4 font-sans text-base leading-relaxed text-body sm:text-lg">
            {sections[1].paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {/* Vercel AI Gateway Comparison Chart Graphic */}
          <div className="mt-7 rounded-[1.25rem] border border-sky-soft/60 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-sky-soft/40 pb-3">
              <p className="font-mono text-xs font-semibold uppercase text-muted">
                Open-weight share, Vercel AI Gateway
              </p>
              <p className="font-mono text-xs text-muted">Source: Vercel Production Index</p>
            </div>

            <div className="mt-6 space-y-5">
              {/* Jun 2026 */}
              <div>
                <p className="font-mono text-xs font-medium text-muted">Jun 2026</p>
                <div className="mt-2 space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="h-4 w-full rounded-md bg-slate-100 overflow-hidden">
                      <div className="h-full bg-brand-bright rounded-md" style={{ width: "29%" }} />
                    </div>
                    <span className="font-mono text-xs font-medium text-ink w-12 text-right">29%</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-4 w-full rounded-md bg-slate-100 overflow-hidden">
                      <div className="h-full bg-sky-soft rounded-md" style={{ width: "4%" }} />
                    </div>
                    <span className="font-mono text-xs font-medium text-muted w-12 text-right">&lt;4%</span>
                  </div>
                </div>
              </div>

              {/* Sep 2026 */}
              <div>
                <p className="font-mono text-xs font-medium text-muted">Sep 2026</p>
                <div className="mt-2 space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="h-4 w-full rounded-md bg-slate-100 overflow-hidden">
                      <div className="h-full bg-brand-bright rounded-md" style={{ width: "71.5%" }} />
                    </div>
                    <span className="font-mono text-xs font-semibold text-ink w-12 text-right">71.5%</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-4 w-full rounded-md bg-slate-100 overflow-hidden">
                      <div className="h-full bg-sky-soft rounded-md" style={{ width: "23%" }} />
                    </div>
                    <span className="font-mono text-xs font-medium text-muted w-12 text-right">23%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-sky-soft/40 pt-4 font-sans text-xs text-muted">
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-brand-bright" />
                <span>Share of tokens (the work)</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-sky-soft" />
                <span>Share of spend (the money)</span>
              </span>
              <span className="ml-auto font-mono text-[0.6875rem]">Data as of Sep 2026</span>
            </div>
          </div>
        </div>
      )}

      {/* Section 03: Why spend on closed models? */}
      {sections[2] && (
        <div className="mt-12">
          <h2 id={sections[2].id} className="scroll-mt-24 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            <span className="font-mono text-brand mr-3">{sections[2].num}</span>
            {sections[2].title}
          </h2>
          <div className="mt-4 space-y-4 font-sans text-base leading-relaxed text-body sm:text-lg">
            {sections[2].paragraphs.slice(0, 2).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {/* 3 Stat Cards */}
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-[1.125rem] border border-sky-soft/60 bg-[#F7F7F8] p-5">
              <p className="font-display text-3xl font-semibold text-brand">19%</p>
              <p className="mt-2 font-sans text-xs leading-relaxed text-muted">
                of enterprise AI usage runs on open models
              </p>
            </div>
            <div className="rounded-[1.125rem] border border-sky-soft/60 bg-[#F7F7F8] p-5">
              <p className="font-display text-3xl font-semibold text-brand">4%</p>
              <p className="mt-2 font-sans text-xs leading-relaxed text-muted">
                of model spend goes to them
              </p>
            </div>
            <div className="rounded-[1.125rem] border border-sky-soft/60 bg-[#F7F7F8] p-5">
              <p className="font-display text-3xl font-semibold text-brand">69%</p>
              <p className="mt-2 font-sans text-xs leading-relaxed text-muted">
                of deployment dollars went to the big three labs
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-4 font-sans text-base leading-relaxed text-body sm:text-lg">
            {sections[2].paragraphs.slice(2).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      )}

      {/* Section 04: Which tasks use open vs closed */}
      {sections[3] && (
        <div className="mt-12">
          <h2 id={sections[3].id} className="scroll-mt-24 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            <span className="font-mono text-brand mr-3">{sections[3].num}</span>
            {sections[3].title}
          </h2>
          <div className="mt-4 space-y-4 font-sans text-base leading-relaxed text-body sm:text-lg">
            {sections[3].paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {/* Task Breakdown Grid */}
          <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-sky-soft/60 bg-[#F7F7F8] p-4">
              <span className="inline-block rounded-full bg-brand/10 px-2.5 py-0.5 font-mono text-[0.6875rem] font-semibold uppercase text-brand">
                Private model
              </span>
              <p className="mt-2.5 font-display text-base font-semibold text-ink">
                Reconciliations
              </p>
            </div>
            <div className="rounded-xl border border-sky-soft/60 bg-[#F7F7F8] p-4">
              <span className="inline-block rounded-full bg-brand/10 px-2.5 py-0.5 font-mono text-[0.6875rem] font-semibold uppercase text-brand">
                Private model
              </span>
              <p className="mt-2.5 font-display text-base font-semibold text-ink">
                Consolidations
              </p>
            </div>
            <div className="rounded-xl border border-sky-soft/60 bg-[#F7F7F8] p-4">
              <span className="inline-block rounded-full bg-brand/10 px-2.5 py-0.5 font-mono text-[0.6875rem] font-semibold uppercase text-brand">
                Private model
              </span>
              <p className="mt-2.5 font-display text-base font-semibold text-ink">
                Reformatting
              </p>
              <p className="mt-1 font-sans text-xs text-muted">the same report, again</p>
            </div>
            <div className="rounded-xl border border-brand/30 bg-brand/5 p-4">
              <span className="inline-block rounded-full bg-brand px-2.5 py-0.5 font-mono text-[0.6875rem] font-semibold uppercase text-white">
                Frontier + human
              </span>
              <p className="mt-2.5 font-display text-base font-semibold text-ink">
                Judgment calls
              </p>
              <p className="mt-1 font-sans text-xs text-muted">that don’t reconcile</p>
            </div>
          </div>
        </div>
      )}

      {/* Section 05: What does it take */}
      {sections[4] && (
        <div className="mt-12">
          <h2 id={sections[4].id} className="scroll-mt-24 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            <span className="font-mono text-brand mr-3">{sections[4].num}</span>
            {sections[4].title}
          </h2>
          <div className="mt-4 space-y-4 font-sans text-base leading-relaxed text-body sm:text-lg">
            {sections[4].paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {/* Checklist */}
          <div className="mt-7 rounded-[1.25rem] border border-sky-soft/60 bg-[#F7F7F8] p-6">
            <p className="font-mono text-xs font-semibold uppercase text-muted">
              Before you move a workload in-house
            </p>
            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-3 text-sm text-ink">
                <span className="flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-md bg-brand text-white">
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                </span>
                <span>Where will the model run, and who can reach the data?</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-ink">
                <span className="flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-md bg-brand text-white">
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                </span>
                <span>Who keeps it patched, monitored and up to date?</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-ink">
                <span className="flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-md bg-brand text-white">
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                </span>
                <span>How is every output checked before it hits the ledger?</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-ink">
                <span className="flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-md bg-brand text-white">
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                </span>
                <span>What does it cost per month, all in, at full volume?</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Section 06: Six-week model */}
      {sections[5] && (
        <div className="mt-12">
          <h2 id={sections[5].id} className="scroll-mt-24 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            <span className="font-mono text-brand mr-3">{sections[5].num}</span>
            {sections[5].title}
          </h2>
          <div className="mt-4 space-y-4 font-sans text-base leading-relaxed text-body sm:text-lg">
            {sections[5].paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      )}

      {/* Section 07: Common questions Accordion */}
      <div className="mt-14">
        <h2 id="s7" className="scroll-mt-24 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          <span className="font-mono text-brand mr-3">07</span>
          Common questions
        </h2>
        <div className="mt-6 divide-y divide-sky-soft/40 rounded-[1.25rem] border border-sky-soft/60 bg-white">
          {faqs.map((faq, i) => (
            <details key={faq.question} className="group p-5 sm:p-6" open={i === 0 ? true : undefined}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-ink group-hover:text-brand">
                <span>{faq.question}</span>
                <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-300 group-open:rotate-180 text-muted" />
              </summary>
              <p className="mt-3 font-sans text-sm leading-relaxed text-body">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>

      {/* Sources Box */}
      <div className="mt-14 rounded-[1.25rem] border border-sky-soft/60 bg-[#F7F7F8] p-6 text-xs text-muted">
        <p className="font-mono font-semibold uppercase text-ink">Sources</p>
        <ol className="mt-3 space-y-2 list-decimal list-inside font-sans">
          {sources.map((s) => (
            <li key={s.source}>
              <span className="text-body font-medium">{s.source}</span> —{" "}
              <span className="font-mono">{s.date}</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 font-mono text-[0.6875rem]">
          Figures checked against these sources on {sourcesCheckedDate}. We update this article when new data is published.
        </p>
      </div>

      {/* Topic Tags */}
      <div className="mt-8 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-sky-soft/80 bg-white px-3.5 py-1 font-mono text-xs text-body"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Author Bio Box */}
      <div className="mt-12 flex flex-col gap-6 rounded-[1.375rem] border border-sky-soft/60 bg-white p-6 sm:p-8 sm:flex-row sm:items-start shadow-sm">
        <Image
          src={authorBio.avatar}
          alt={authorBio.name}
          width={72}
          height={72}
          className="h-18 w-18 shrink-0 rounded-full object-cover object-[50%_20%] shadow-[0_0_0_2px_#fff,0_0_0_4px_#E4E4E7]"
        />
        <div>
          <p className="font-mono text-xs font-semibold uppercase text-muted">Written by</p>
          <p className="mt-1 font-display text-lg font-semibold text-ink">{authorBio.name}</p>
          <p className="font-sans text-xs text-muted">{authorBio.role}</p>
          <p className="mt-3 font-sans text-sm leading-relaxed text-body">{authorBio.bio}</p>
          <p className="mt-4 font-mono text-xs text-muted">
            Published {authorBio.publishedDate} · Updated {authorBio.updatedDate}
          </p>
        </div>
      </div>
    </article>
  );
}
