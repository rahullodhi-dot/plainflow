import Image from "next/image";
import Link from "next/link";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { AboutPageContent } from "@/types";

interface AboutTeamProps {
  team: AboutPageContent["team"];
}

export function AboutTeam({ team }: AboutTeamProps) {
  const { eyebrow, title, subtitle, members } = team;

  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        <Reveal>
          <div className="max-w-2xl">
            <Eyebrow dashes="start" dashClassName="bg-sky" className="text-sky-dark">
              {eyebrow}
            </Eyebrow>

            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.015em] text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {title}
            </h2>

            <p className="mt-4 font-sans text-base leading-relaxed text-body sm:text-lg">
              {subtitle}
            </p>
          </div>
        </Reveal>

        {/* 3 Team Cards */}
        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member, idx) => (
            <Reveal key={member.name} delay={idx * 90}>
              <div className="flex h-full flex-col rounded-[1.5rem] border border-sky-soft/60 bg-white p-7 sm:p-8 shadow-sm transition-all duration-300 hover:border-brand/30 hover:shadow-[0_1.5rem_3.125rem_-1.25rem_rgba(10,10,14,0.1)]">
                <div className="flex items-center gap-4">
                  {member.avatar ? (
                    <Image
                      src={member.avatar}
                      alt={member.name}
                      width={60}
                      height={60}
                      className="h-15 w-15 rounded-full object-cover object-[50%_20%] shadow-[0_0_0_2px_#fff,0_0_0_3px_#E4E4E7]"
                    />
                  ) : (
                    <div className="flex h-15 w-15 items-center justify-center rounded-full bg-brand font-mono text-base font-semibold text-white">
                      {member.initials || "PF"}
                    </div>
                  )}
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink sm:text-xl">
                      {member.profileHref ? (
                        <Link href={member.profileHref} className="transition-colors hover:text-brand">
                          {member.name}
                        </Link>
                      ) : (
                        member.name
                      )}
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
