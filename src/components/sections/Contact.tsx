import { contact, contactUi, sections, socialLinks } from '@/content';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { Icon } from '@/components/ui/Icon';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SocialLink, visibleSocialLinks } from '@/components/ui/SocialLink';
import { ContactForm } from './ContactForm';

export function Contact() {
  const copy = sections.contact;
  const socials = visibleSocialLinks(socialLinks);
  return (
    <SectionContainer id="contact" tone="raised">
      <div className="facet facet--lg contact">
        <div className="contact__intro">
          <SectionHeading id="contact" title={copy.title} description={copy.description} />
          <div className="contact__email">
            <Icon name="mail" size={20} />
            <div>
              <p className="contact__email-title">{contactUi.emailAreaTitle}</p>
              {contact.email ? (
                <a className="text-link" href={`mailto:${contact.email}`} dir="ltr">
                  {contact.email}
                </a>
              ) : (
                <p className="contact__email-missing">
                  {contactUi.emailMissing}
                </p>
              )}
            </div>
          </div>
          {socials.length > 0 ? (
            <ul className="social-list" aria-label="شبکه‌های اجتماعی">
              {socials.map((s) => (
                <li key={s.id}>
                  <SocialLink link={s} />
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <ContactForm />
      </div>
    </SectionContainer>
  );
}
