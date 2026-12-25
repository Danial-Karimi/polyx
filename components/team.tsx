import { TeamBlock } from "@/components/blocks/team";
import { TEAM_MEMBERS } from "@/lib/content";

export function Team() {
  return (
    <TeamBlock
      eyebrow="تیم"
      title="سه تخصص، یک تیم."
      description="POLYX از ترکیب سه حوزه‌ی مکمل تشکیل شده است: هوش مصنوعی، بک‌اند و فرانت‌اند."
      members={TEAM_MEMBERS.map((member) => ({
        name: member.name,
        role: member.role,
        skills: member.skills,
        github: member.github,
      }))}
    />
  );
}
