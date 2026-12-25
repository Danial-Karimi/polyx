import { Mail } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { ContactForm } from "@/components/contact-form";
import { SectionLabel } from "@/components/section-label";
import { SITE } from "@/lib/site";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-line bg-bg py-20 sm:py-24 lg:py-32"
    >
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <SectionLabel>شروع گفت‌وگو</SectionLabel>
          <h2
            id="contact-title"
            className="mt-5 text-[clamp(1.7rem,3.2vw,2.6rem)] font-extrabold leading-[1.5]"
          >
            درباره‌ی پروژه‌تان بنویسید.
          </h2>
          <div className="mt-6 space-y-5 text-[1rem] leading-[2.05] text-muted">
            <p>
              فرم را پر کنید. با کلیک روی دکمه، یک ایمیل آماده در Gmail باز می‌شود که اطلاعات فرم
              را دارد؛ آن را بررسی کنید و خودتان ارسال کنید.
            </p>
            <p>
              این فرم به سرور متصل نیست و چیزی ذخیره نمی‌کند. اگر Gmail در دسترس نبود، همین ایمیل
              را با برنامه‌ی ایمیل خودتان بفرستید یا مستقیم به نشانی زیر بنویسید.
            </p>
          </div>

          <div className="mt-9 border-t border-line pt-6">
            <p className="text-[0.875rem] font-semibold text-subtle">ایمیل مستقیم</p>
            <a
              href={`mailto:${SITE.email}`}
              className="link-underline mt-1 inline-flex min-h-11 items-center gap-2.5"
            >
              <Mail className="size-4 shrink-0 text-accent" aria-hidden="true" />
              <span dir="ltr" className="text-[1.05rem] font-semibold">
                {SITE.email}
              </span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
