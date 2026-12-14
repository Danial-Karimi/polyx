import { brand, contact, headerCta, navigation, socialLinks } from '@/content';
import { faYear } from '@/lib/format';
import { Icon } from '@/components/ui/Icon';
import { Logo } from '@/components/ui/Logo';
import { SocialLink, visibleSocialLinks } from '@/components/ui/SocialLink';
import { PageContainer } from './PageContainer';

export function Footer() {
  const socials = visibleSocialLinks(socialLinks);
  return (
    <footer className="site-footer">
      <PageContainer>
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <a href="#top" aria-label="POLYX، بازگشت به ابتدای صفحه" className="site-footer__logo">
              <Logo height={34} />
            </a>
            <p className="site-footer__text">{brand.description}</p>
          </div>

          <nav aria-label="ناوبری پاورقی" className="site-footer__col">
            <h2 className="site-footer__heading">بخش‌های صفحه</h2>
            <ul className="site-footer__list">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">ارتباط با ما</h2>
            <ul className="site-footer__list">
              <li>
                <a href={headerCta.href}>{headerCta.label}</a>
              </li>
              {contact.email ? (
                <li>
                  <a href={`mailto:${contact.email}`} dir="ltr">
                    {contact.email}
                  </a>
                </li>
              ) : null}
            </ul>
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
        </div>

        <div className="site-footer__bottom">
          <p>
            © {faYear()} {brand.name}. همه‌ی حقوق محفوظ است.
          </p>
          <a className="site-footer__top" href="#top">
            <span>بازگشت به بالا</span>
            <Icon name="arrow-down" size={16} />
          </a>
        </div>
      </PageContainer>
    </footer>
  );
}
