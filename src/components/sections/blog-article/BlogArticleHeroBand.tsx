interface BlogArticleHeroBandProps {
  leadTagline: string;
  highlightTagline: string;
  plannedMultiple: string;
  actualMultiple: string;
  sourceText: string;
}

export function BlogArticleHeroBand({
  leadTagline,
  highlightTagline,
  plannedMultiple,
  actualMultiple,
  sourceText,
}: BlogArticleHeroBandProps) {
  return (
    <section className="bg-white px-5 sm:px-8 lg:px-20 pt-8 sm:pt-10">
      <div className="mx-auto max-w-[90rem]">
        <figure
          aria-label={sourceText}
          className="relative min-h-[18.75rem] overflow-hidden rounded-[1.75rem] p-8 sm:p-12 lg:px-14 lg:py-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_35rem] lg:gap-14 text-white bg-[radial-gradient(60%_100%_at_100%_0%,rgba(221,43,76,0.26),transparent_70%),radial-gradient(50%_80%_at_0%_100%,rgba(78,159,216,0.14),transparent_70%),linear-gradient(160deg,#0C0C12,#050507)] shadow-[0_3.125rem_5.625rem_-3.125rem_rgba(10,10,14,0.8),inset_0_0_0_1px_rgba(255,255,255,0.08)]"
        >
          {/* Left Text */}
          <div>
            <p className="flex items-center gap-3 font-mono text-xs font-medium tracking-[0.08em] uppercase text-sky-soft">
              <span aria-hidden="true" className="h-0.5 w-6 bg-brand-bright" />
              <span>Open vs. closed AI</span>
            </p>
            <p className="mt-4 font-display text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-white sm:text-4xl lg:text-[3.5rem]">
              {leadTagline}
              <br />
              <span className="text-brand-bright">{highlightTagline}</span>
            </p>
          </div>

          {/* Right Horizontal Comparison Chart */}
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-[4.75rem_minmax(0,1fr)_3.5rem] items-center gap-3.5">
              <span className="font-mono text-xs text-white/70">Planned</span>
              <div className="h-7.5 rounded-lg bg-white/[0.06] p-0.5">
                <span
                  className="block h-full rounded-md bg-sky-soft"
                  style={{ width: "40.4%" }}
                />
              </div>
              <span className="font-mono text-base font-medium text-sky-soft text-right">
                {plannedMultiple}
              </span>
            </div>

            <div className="grid grid-cols-[4.75rem_minmax(0,1fr)_3.5rem] items-center gap-3.5">
              <span className="font-mono text-xs text-white/70">Actual</span>
              <div className="h-7.5 rounded-lg bg-brand-bright" />
              <span className="font-mono text-base font-semibold text-white text-right">
                {actualMultiple}
              </span>
            </div>

            <p className="mt-1 border-t border-white/12 pt-3.5 font-mono text-xs text-white/60">
              {sourceText}
            </p>
          </div>
        </figure>
      </div>
    </section>
  );
}
