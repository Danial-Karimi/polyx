import { Contact } from "@/components/contact";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { Intro } from "@/components/intro";
import { Services } from "@/components/services";
import { Support } from "@/components/support";
import { Team } from "@/components/team";
import { TechStack } from "@/components/tech-stack";
import { Workflow } from "@/components/workflow";

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <Intro />
      <Services />
      <TechStack />
      <Workflow />
      <Support />
      <Team />
      <Contact />
      <Faq />
    </main>
  );
}
