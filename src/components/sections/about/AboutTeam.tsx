import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { AboutPageContent } from "@/types";

interface AboutTeamProps {
  team: AboutPageContent["team"];
}

/** "Leadership & Team" on /about: the finance practice and the engineering team, side by side. */
export function AboutTeam({ team }: AboutTeamProps) {
  const { eyebrow, title, subtitle, members } = team;

  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        <Reveal>
          <div className="max-w-2xl">
            <Eyebrow dashes="start" dashClassName="bg-sky">
              {eyebrow}
            </Eyebrow>

            <h2 className="heading-section mt-4 text-ink">
              {title}
            </h2>

            <p className="mt-4 font-sans text-base leading-relaxed text-body sm:text-lg">
              {subtitle}
            </p>
          </div>
        </Reveal>

        {/* One card per team */}
        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2">
          {members.map((member, idx) => (
            <Reveal key={member.name} delay={idx * 90}>
              <div className="flex h-full flex-col rounded-[1.5rem] border border-sky-soft/60 bg-white p-7 sm:p-8 shadow-sm transition-all duration-300 hover:border-brand/30 hover:shadow-[0_1.5rem_3.125rem_-1.25rem_rgba(10,10,14,0.1)]">
                <div className="flex items-center gap-4">
                  <div
                    aria-hidden="true"
                    className="flex size-15 flex-none items-center justify-center rounded-full bg-brand font-mono text-base font-semibold text-white"
                  >
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink sm:text-xl">
                      {member.name}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm font-medium text-brand">
                      {member.role}
                    </p>
                  </div>
                </div>

                <p className="mt-5 font-sans text-sm leading-relaxed text-body">
                  {member.bio}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
