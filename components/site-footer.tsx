import { RetroGridBackground } from "@/components/backgrounds/retro-grid";
import { Logo } from "@/components/brand-mark";
import { NAV_LINKS, SITE } from "@/lib/site";

export function SiteFooter() {
  const year = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year: "numeric" }).format(new Date());

  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg-soft">
      <RetroGridBackground />
      <div className="container-page relative z-10 py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <a
              href="#top"
              aria-label="POLYX، بازگشت به ابتدای صفحه"
              className="inline-block rounded-[2px]"
            >
              <Logo size={40} />
            </a>
            <p className="mt-5 max-w-[30rem] text-[0.9375rem] leading-[1.95] text-muted">
              استودیوی مهندسی نرم‌افزار و هوش مصنوعی؛ از تحلیل مسئله و معماری تا توسعه، تحویل و
              بهبود سامانه‌های دیجیتال.
            </p>
          </div>

          <nav aria-label="ناوبری پانویس" className="lg:col-span-3">
            <p className="text-[0.875rem] font-semibold text-subtle">بخش‌ها</p>
            <ul className="mt-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-[0.9375rem] text-muted transition-colors duration-200 hover:text-fg"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="text-[0.875rem] font-semibold text-subtle">ارتباط</p>
            <ul className="mt-4 space-y-2.5 text-[0.9375rem]">
              <li>
                <a href={`mailto:${SITE.email}`} className="link-underline inline-block">
                  <span dir="ltr" className="inline-block">
                    {SITE.email}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.url}
                  dir="ltr"
                  className="link-underline inline-block"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  polyxteam.ir
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-line pt-6 text-[0.8125rem] text-subtle sm:flex-row sm:items-center">
          <p>© {year} {SITE.name}. همه‌ی حقوق محفوظ است.</p>
          <p lang="en" translate="no">
            polyxteam.ir
          </p>
        </div>
      </div>
    </footer>
  );
}
