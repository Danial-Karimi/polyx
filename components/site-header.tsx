"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand-mark";
import { CONTACT_CTA, NAV_LINKS, SITE } from "@/lib/site";

export function SiteHeader() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    document.documentElement.style.overflow = open ? "hidden" : "";

    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const closeMenu = () => {
    if (dialogRef.current?.open) dialogRef.current.close();
    document.documentElement.style.overflow = "";
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-bg/85 backdrop-blur-md">
      <div className="container-page flex h-18 items-center justify-between gap-4">
        <a
          href="#top"
          aria-label="POLYX، بازگشت به ابتدای صفحه"
          className="shrink-0 rounded-[2px]"
        >
          <Logo />
        </a>

        <nav aria-label="ناوبری اصلی" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center rounded-[2px] px-3.5 text-[0.9375rem] font-medium text-muted transition-colors duration-200 hover:text-fg"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href="#contact" className="btn btn-primary hidden h-11 px-5 text-sm sm:inline-flex">
            {CONTACT_CTA}
          </a>
          <button
            type="button"
            className="btn btn-ghost size-11 min-h-0 px-0 py-0 lg:hidden"
            aria-label="باز کردن منوی ناوبری"
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog
        id="mobile-menu"
        ref={dialogRef}
        aria-label="منوی ناوبری"
        className="mobile-menu fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-bg p-0 text-fg backdrop:bg-bg/80 lg:hidden"
        onClose={() => setOpen(false)}
      >
        <div className="container-page flex min-h-full flex-col py-4">
          <div className="flex h-10 items-center justify-between">
            <Logo />
            <button
              type="button"
              className="btn btn-ghost size-11 min-h-0 px-0 py-0"
              aria-label="بستن منوی ناوبری"
              onClick={closeMenu}
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="ناوبری موبایل" className="mt-8">
            <ul className="border-t border-line">
              {NAV_LINKS.map((link) => (
                <li key={link.href} className="border-b border-line">
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className="flex min-h-14 items-center text-[1.35rem] font-semibold text-fg transition-colors duration-200 hover:text-accent-strong"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-8 space-y-5">
            <a
              href="#contact"
              onClick={closeMenu}
              className="btn btn-primary h-12 w-full text-base"
            >
              {CONTACT_CTA}
            </a>
            <p className="text-[0.9375rem] text-muted">
              ایمیل مستقیم:{" "}
              <a href={`mailto:${SITE.email}`} dir="ltr" className="link-underline inline-block">
                {SITE.email}
              </a>
            </p>
          </div>
        </div>
      </dialog>
    </header>
  );
}
