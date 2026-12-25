import { SITE } from "@/lib/site";
import { FAQ_ITEMS, TEAM_MEMBERS } from "@/lib/content";

export function buildStructuredData() {
  const organizationId = `${SITE.url}/#organization`;
  const websiteId = `${SITE.url}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: SITE.name,
        alternateName: "POLYX Studio",
        url: SITE.url,
        email: SITE.email,
        inLanguage: "fa-IR",
        description: SITE.description,
        logo: {
          "@type": "ImageObject",
          url: `${SITE.url}/apple-icon.png`,
          width: 180,
          height: 180,
        },
        knowsAbout: [
          "Software Engineering",
          "Web Application Development",
          "Artificial Intelligence",
          "Machine Learning",
          "Next.js",
          "React",
          "Laravel",
          "Go",
          "NestJS",
          "Python",
          "Flutter",
          "Docker",
          "Linux",
        ],
        member: TEAM_MEMBERS.map((member) => ({
          "@type": "Person",
          name: member.name,
          jobTitle: member.role,
          worksFor: { "@id": organizationId },
          knowsAbout: [...member.skills],
          ...(member.github ? { sameAs: [member.github] } : {}),
        })),
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE.url,
        name: SITE.name,
        inLanguage: "fa-IR",
        publisher: { "@id": organizationId },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE.url}/#faq`,
        inLanguage: "fa-IR",
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
}
