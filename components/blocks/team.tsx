import { SectionLabel } from "@/components/section-label";
import { Avatar } from "@/components/ui/avatar";

/**
 * Adapted from VibeFarsi `blocks/team` (https://vibefarsi.ir/blocks/team).
 * Customizations for POLYX:
 * - three-column layout with verified skills as chips and a GitHub link
 * - monogram Avatar in the violet tile instead of photos (no photos were provided)
 * - no invented bios
 */
export interface Member {
  name: string;
  role: string;
  skills?: readonly string[];
  github?: string;
  src?: string;
}

export function TeamBlock({
  eyebrow = "تیم",
  title,
  description,
  members,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  members: Member[];
}) {
  return (
    <section id="team" aria-labelledby="team-title" className="bg-bg py-20 sm:py-24 lg:py-32">
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <SectionLabel>{eyebrow}</SectionLabel>
            <h2
              id="team-title"
              className="mt-5 text-[clamp(1.7rem,3.2vw,2.6rem)] font-extrabold leading-[1.5]"
            >
              {title}
            </h2>
          </div>
          <p className="text-[1rem] leading-[2] text-muted lg:col-span-5">{description}</p>
        </div>

        <ul className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3 lg:gap-5">
          {members.map((member) => (
            <li
              key={member.name}
              className="card card-interactive group flex flex-col p-6 sm:p-7"
            >
              <div className="flex items-center gap-4">
                <Avatar name={member.name} src={member.src} size="lg" />
                <div className="min-w-0">
                  <h3
                    lang="en"
                    translate="no"
                    className="break-words text-[1.12rem] font-bold leading-[1.5]"
                  >
                    {member.name}
                  </h3>
                  <p className="mt-1 text-[0.9375rem] leading-[1.7] text-muted">{member.role}</p>
                </div>
              </div>

              {member.skills && member.skills.length > 0 ? (
                <ul aria-label={`مهارت‌های ${member.name}`} className="mt-6 flex flex-wrap gap-2">
                  {member.skills.map((skill) => (
                    <li key={skill} lang="en" translate="no" className="chip">
                      {skill}
                    </li>
                  ))}
                </ul>
              ) : null}

              {member.github ? (
                <p className="mt-auto pt-6">
                  <a
                    href={member.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex min-h-11 items-center text-[0.9rem] font-medium"
                  >
                    پروفایل GitHub
                    <span className="sr-only"> {member.name}</span>
                  </a>
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
