import Link from "next/link";

import { founderNames, founderPageHref } from "@/data/founder";

interface FounderNameTextProps {
  text: string;
}

/**
 * Plain text where the first mention of the founder's name links to his page.
 * Used in descriptions that name Naveen, such as the founder video intro and the
 * "Still have a question?" cards. Do not use it inside another link or button.
 */
export function FounderNameText({ text }: FounderNameTextProps) {
  const name = founderNames.find((candidate) => text.includes(candidate));
  if (!name) return text;

  const start = text.indexOf(name);
  return (
    <>
      {text.slice(0, start)}
      <Link
        href={founderPageHref}
        className="font-semibold text-current underline decoration-current/40 underline-offset-[0.1875rem] transition-colors hover:decoration-current"
      >
        {name}
      </Link>
      {text.slice(start + name.length)}
    </>
  );
}
