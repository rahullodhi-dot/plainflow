import Link from "next/link";

import type { FaqMoreLinkContent } from "@/types";

interface FaqMoreLinkProps {
  link: FaqMoreLinkContent;
}

/** "See all questions" link under the intro of every page's FAQ section. */
export function FaqMoreLink({ link }: FaqMoreLinkProps) {
  return (
    <Link
      href={link.href}
      className="mt-4 inline-flex min-h-11 items-center gap-2 text-base font-semibold text-brand underline-offset-4 hover:underline lg:mt-5.5"
    >
      {link.label} <span aria-hidden="true">→</span>
    </Link>
  );
}
