'use client';

import { useEffect, useRef, useState } from 'react';
import { headerCta, navigation } from '@/content';
import { ActiveNavigationIndicator } from '@/components/interaction/ActiveNavigationIndicator';
import { useActiveSection } from '@/components/interaction/useActiveSection';
import { Button } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import { Logo } from '@/components/ui/Logo';
import { PageContainer } from './PageContainer';

const OBSERVED = ['top', ...navigation.map((n) => n.id)];
const DESKTOP_QUERY = '(min-width: 64rem)';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(OBSERVED);
  const listRef = useRef<HTMLUListElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // While the mobile sheet is open: close on Escape / desktop width, lock page scroll, make the page inert.
  useEffect(() => {
    if (!open) return;
    const main = document.getElementById('main');
    const footer = document.querySelector<HTMLElement>('.site-footer');
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    main?.setAttribute('inert', '');
    footer?.setAttribute('inert', '');

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const media = window.matchMedia(DESKTOP_QUERY);
    const onMedia = () => media.matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    media.addEventListener('change', onMedia);

    return () => {
      document.body.style.overflow = previousOverflow;
      main?.removeAttribute('inert');
      footer?.removeAttribute('inert');
      document.removeEventListener('keydown', onKey);
      media.removeEventListener('change', onMedia);
    };
  }, [open]);

  return (
    <header className="site-header" data-scrolled={scrolled} data-open={open}>
      <PageContainer className="site-header__bar">
        <a className="site-header__logo" href="#top" aria-label="POLYX، بازگشت به ابتدای صفحه" onClick={() => setOpen(false)}>
          <Logo height={30} priority />
        </a>

        <nav className="site-nav" aria-label="ناوبری اصلی">
          <ul className="site-nav__list" ref={listRef}>
            {navigation.map((item) => (
              <li key={item.id}>
                <a
                  className="site-nav__link"
                  href={item.href}
                  data-nav-id={item.id}
                  aria-current={active === item.id ? 'location' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <ActiveNavigationIndicator listRef={listRef} activeId={active} />
        </nav>

        <div className="site-header__actions">
          <Button href={headerCta.href} size="sm" className="site-header__cta">
            {headerCta.label}
          </Button>
          <IconButton
            ref={toggleRef}
            label={open ? 'بستن منو' : 'باز کردن منو'}
            icon={open ? 'close' : 'menu'}
            className="site-header__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          />
        </div>
      </PageContainer>

      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav aria-label="ناوبری موبایل" className="mobile-menu__nav">
          <ul className="mobile-menu__list">
            {navigation.map((item) => (
              <li key={item.id}>
                <a
                  className="mobile-menu__link"
                  href={item.href}
                  aria-current={active === item.id ? 'location' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <Button href={headerCta.href} size="lg" className="mobile-menu__cta" onClick={() => setOpen(false)}>
            {headerCta.label}
          </Button>
        </nav>
      </div>
    </header>
  );
}
