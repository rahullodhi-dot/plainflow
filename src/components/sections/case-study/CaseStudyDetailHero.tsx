import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { PageHero, PageHeroText } from "@/components/shared/PageHero";
import type { CaseStudyItem } from "@/types";

interface CaseStudyDetailHeroProps {
  study: CaseStudyItem;
  /** Label of the link back to the case studies overview. */
  backLabel: string;
}

/** Top of a single case study: who the customer is, what changed, and a photo. */
export function CaseStudyDetailHero({ study, backLabel }: CaseStudyDetailHeroProps) {
  const { sector, heading, lead, image } = study;

  return (
    <PageHero
      breadcrumb={
        <Link
          href="/case-studies"
          className="inline-flex min-h-11 items-center gap-1.5 font-mono text-xs tracking-[0.08em] text-muted uppercase transition-colors hover:text-brand"
        >
          <ArrowLeft aria-hidden="true" className="size-3" />
          {backLabel}
        </Link>
      }
      eyebrow={sector}
      title={heading}
      aside={
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-mist sm:aspect-[16/9] lg:aspect-auto lg:h-108">
          <Image src={image} alt="" fill priority sizes="(max-width: 1024px) 100vw, 35rem" className="object-cover" />
        </div>
      }
    >
      <PageHeroText>{lead}</PageHeroText>
    </PageHero>
  );
}
