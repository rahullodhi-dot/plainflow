import Image from "next/image";
import { Check } from "lucide-react";

import { cn } from "@/lib/utils";
import type { BlogArticleBlock } from "@/types";

type BlockOf<Type> = Extract<BlogArticleBlock, { type: Type }>;

/**
 * Draws the content of one article section, in the order given in the data file.
 * Used by BlogArticleProse for every blog article.
 */
export function BlogArticleBlocks({ blocks }: { blocks: BlogArticleBlock[] }) {
  return (
    <div className="mt-4 space-y-4 font-sans text-base leading-relaxed text-body sm:text-lg">
      {blocks.map((block, index) => (
        <ArticleBlock key={index} block={block} />
      ))}
    </div>
  );
}

function ArticleBlock({ block }: { block: BlogArticleBlock }) {
  if (typeof block === "string") return <p>{block}</p>;

  switch (block.type) {
    case "list":
      return <ListBlock block={block} />;
    case "table":
      return <TableBlock block={block} />;
    case "stats":
      return <StatsBlock block={block} />;
    case "barChart":
      return <BarChartBlock block={block} />;
    case "cards":
      return <CardsBlock block={block} />;
    case "checklist":
      return <ChecklistBlock block={block} />;
    case "image":
      return <ImageBlock block={block} />;
  }
}

/** Bullet or numbered list, with an optional bold opening on each item. */
function ListBlock({ block }: { block: BlockOf<"list"> }) {
  const ListTag = block.ordered ? "ol" : "ul";

  return (
    <ListTag
      className={cn(
        "space-y-3 pl-6 marker:font-semibold marker:text-brand",
        block.ordered ? "list-decimal" : "list-disc",
      )}
    >
      {block.items.map((item) => (
        <li key={item.lead ?? item.text} className="pl-1.5">
          {item.lead && <strong className="font-semibold text-ink">{item.lead} </strong>}
          {item.text}
        </li>
      ))}
    </ListTag>
  );
}

/** Comparison table. Scrolls sideways inside its own box on phones. */
function TableBlock({ block }: { block: BlockOf<"table"> }) {
  return (
    <div className="my-6">
      <p className="font-display text-[1.1875rem] font-semibold text-ink">{block.caption}</p>
      <div
        role="region"
        aria-label={block.caption}
        tabIndex={0}
        className="mt-5 overflow-x-auto rounded-[0.875rem] border border-line bg-white focus-visible:outline-2 focus-visible:outline-ink"
      >
        <table className="w-full min-w-120 border-collapse text-left text-sm leading-[1.55] sm:text-base">
          <caption className="sr-only">{block.caption}</caption>
          <thead className="bg-ink text-white">
            <tr>
              {block.columns.map((column, index) => (
                <th
                  key={index}
                  scope="col"
                  className="px-3.5 py-3 font-mono text-xs font-medium tracking-[0.06em] uppercase"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map(([heading, ...cells]) => (
              <tr key={heading} className="border-t border-line align-top">
                <th scope="row" className="px-3.5 py-3 font-semibold text-ink">
                  {heading}
                </th>
                {cells.map((cell, index) => (
                  <td key={index} className="px-3.5 py-3 text-body">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** Row of large figures. */
function StatsBlock({ block }: { block: BlockOf<"stats"> }) {
  return (
    <div className="my-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
      {block.items.map((stat) => (
        <div key={stat.label} className="rounded-[1.125rem] border border-sky-soft/60 bg-panel p-5">
          <p className="font-display text-3xl font-semibold text-brand">{stat.value}</p>
          <p className="mt-2 text-xs leading-relaxed text-muted">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}

/** Grouped horizontal bars. Every group uses the same bar labels, shown once as the legend. */
function BarChartBlock({ block }: { block: BlockOf<"barChart"> }) {
  return (
    <div className="my-7 rounded-[1.25rem] border border-sky-soft/60 bg-white p-6 text-xs text-muted shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-soft/40 pb-3 font-mono">
        <p className="font-semibold uppercase">{block.title}</p>
        <p>{block.source}</p>
      </div>

      <div className="mt-6 space-y-5">
        {block.groups.map((group) => (
          <div key={group.label}>
            <p className="font-mono font-medium">{group.label}</p>
            <div className="mt-2 space-y-2">
              {group.bars.map((bar) => (
                <div key={bar.label} className="flex items-center gap-3">
                  <span className="sr-only">{bar.label}</span>
                  <div className="h-4 w-full overflow-hidden rounded-md bg-surface">
                    <div
                      className={cn("h-full rounded-md", bar.highlight ? "bg-brand-bright" : "bg-sky-soft")}
                      style={{ width: `${bar.percent}%` }}
                    />
                  </div>
                  <span className={cn("w-12 text-right font-mono font-medium", bar.highlight && "text-ink")}>
                    {bar.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-sky-soft/40 pt-4">
        {block.groups[0]?.bars.map((bar) => (
          <span key={bar.label} className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className={cn("size-2.5 rounded-full", bar.highlight ? "bg-brand-bright" : "bg-sky-soft")}
            />
            {bar.label}
          </span>
        ))}
        {block.note && <span className="ml-auto font-mono text-[0.6875rem]">{block.note}</span>}
      </div>
    </div>
  );
}

/** Small tagged cards, for example which kind of model suits each task. */
function CardsBlock({ block }: { block: BlockOf<"cards"> }) {
  return (
    <div className="my-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
      {block.items.map((card) => (
        <div
          key={card.title}
          className={cn(
            "rounded-xl border p-4",
            card.highlight ? "border-brand/30 bg-brand/5" : "border-sky-soft/60 bg-panel",
          )}
        >
          <span
            className={cn(
              "inline-block rounded-full px-2.5 py-0.5 font-mono text-[0.6875rem] font-semibold uppercase",
              card.highlight ? "bg-brand text-white" : "bg-brand/10 text-brand",
            )}
          >
            {card.tag}
          </span>
          <p className="mt-2.5 font-display text-base font-semibold text-ink">{card.title}</p>
          {card.note && <p className="mt-1 text-xs text-muted">{card.note}</p>}
        </div>
      ))}
    </div>
  );
}

/** Boxed list of checks with green ticks. */
function ChecklistBlock({ block }: { block: BlockOf<"checklist"> }) {
  return (
    <div className="my-7 rounded-[1.25rem] border border-sky-soft/60 bg-panel p-6">
      <p className="font-mono text-xs font-semibold text-muted uppercase">{block.title}</p>
      <ul className="mt-4 space-y-3">
        {block.items.map((item) => (
          <li key={item} className="flex items-center gap-3 text-sm text-ink">
            <span
              aria-hidden="true"
              className="flex size-5.5 shrink-0 items-center justify-center rounded-md bg-success text-white"
            >
              <Check className="size-3.5 stroke-[2.5]" />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Framed product screenshot inside an article section. */
function ImageBlock({ block }: { block: BlockOf<"image"> }) {
  return (
    <figure className="mt-8 rounded-[1.375rem] bg-[#F1F7FC] px-5 pt-6 pb-5 sm:px-8 sm:pt-8 sm:pb-6.5">
      <Image
        src={block.src}
        alt={block.alt}
        width={block.width}
        height={block.height}
        sizes="(min-width: 1024px) 42.5rem, 100vw"
        className="h-auto w-full drop-shadow-[0_1.25rem_1.125rem_rgba(16,30,54,0.2)]"
      />
      {block.caption && (
        <figcaption className="mt-4.5 text-center font-sans text-sm leading-normal text-[#52525B]">
          {block.caption}
        </figcaption>
      )}
    </figure>
  );
}
