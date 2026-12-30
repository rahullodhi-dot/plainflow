import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { homeIntroContent } from "@/data/home";

/** What Plainflow does, in one paragraph. Sits between the homepage hero and How it works. */
export function HomeIntro() {
  const { eyebrow, title, description } = homeIntroContent;

  return (
    <section aria-labelledby="intro-title" className="bg-white py-14 sm:py-20 lg:py-24">
      <Reveal className="mx-auto grid max-w-240 gap-5 px-5 sm:px-10 lg:max-w-360 lg:grid-cols-2 lg:gap-20 lg:px-20">
        <div>
          <Eyebrow dashes="start">{eyebrow}</Eyebrow>
          <h2 id="intro-title" className="heading-section mt-4 text-balance text-ink">
            {title}
          </h2>
        </div>
        <p className="text-base leading-[1.65] text-body sm:text-lg lg:pt-8">{description}</p>
      </Reveal>
    </section>
  );
}
