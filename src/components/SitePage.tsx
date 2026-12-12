import { skipLink } from '@/content';
import { Footer } from './layout/Footer';
import { Header } from './layout/Header';
import { Contact } from './sections/Contact';
import { Faq } from './sections/Faq';
import { Hero } from './sections/Hero';
import { Process } from './sections/Process';
import { Projects } from './sections/Projects';
import { Services } from './sections/Services';
import { Team } from './sections/Team';
import { Technologies } from './sections/Technologies';

/** The complete one-page experience: header → hero → 7 content sections → footer. */
export function SitePage() {
  return (
    <>
      <a className="skip-link" href={skipLink.href}>
        {skipLink.label}
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Technologies />
        <Services />
        <Projects />
        <Process />
        <Team />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
