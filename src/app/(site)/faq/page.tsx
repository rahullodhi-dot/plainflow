import type { Metadata } from "next";

import { FaqPageView } from "@/components/sections/faq/FaqPageView";
import { faqPageContent } from "@/data/faq";

export const metadata: Metadata = {
  title: faqPageContent.metadata.title,
  description: faqPageContent.metadata.description,
};

/** Full searchable FAQ page at /faq. */
export default function FaqPage() {
  return <FaqPageView content={faqPageContent} />;
}
