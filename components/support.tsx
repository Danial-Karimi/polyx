import { MessageSquare, Server, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { SectionLabel } from "@/components/section-label";
import {
  SecurityVisual,
  SupportInboxVisual,
  UptimeVisual,
} from "@/components/support-visuals";

export function Support() {
  return (
    <section
      id="support"
      aria-labelledby="support-title"
      className="relative overflow-hidden bg-bg py-20 sm:py-24 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="ambient ambient-purple -end-40 top-10 h-[30rem] w-[36rem] opacity-40" />
      </div>

      <div className="container-page relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <SectionLabel>پشتیبانی و نگهداری</SectionLabel>
          <h2
            id="support-title"
            className="mt-6 text-[clamp(1.85rem,3.8vw,2.95rem)] font-extrabold leading-[1.5]"
          >
            <span className="block">بعد از تحویل هم</span>
            <span className="block text-muted">در دسترس هستیم.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[1rem] leading-[2.05] text-muted">
            کار ما با تحویل محصول تمام نمی‌شود. POLYX در نگهداری، پایش و بهبود محصول همراه شما
            می‌ماند.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-12 lg:gap-5">
          <Reveal className="lg:col-span-6">
            <article
              aria-labelledby="support-continuous"
              className="card card-interactive group flex h-full flex-col overflow-hidden p-6 sm:p-8"
            >
              <span className="icon-tile">
                <MessageSquare className="size-5" aria-hidden="true" />
              </span>
              <h3
                id="support-continuous"
                className="mt-5 text-[1.35rem] font-extrabold leading-[1.55]"
              >
                همراهی و پاسخ‌گویی
              </h3>
              <p className="mt-3 text-[0.95rem] leading-[2] text-muted">
                بعد از تحویل هم در دسترس هستیم تا سؤال‌ها را جواب بدهیم، تغییرات لازم را اعمال
                کنیم و محصول را بهتر کنیم.
              </p>
              <div className="mt-auto pt-7">
                <SupportInboxVisual />
              </div>
            </article>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-6">
            <article
              aria-labelledby="support-infra"
              className="card card-interactive group flex h-full flex-col overflow-hidden p-6 sm:p-8"
            >
              <span className="icon-tile">
                <Server className="size-5" aria-hidden="true" />
              </span>
              <h3
                id="support-infra"
                className="mt-5 text-[1.35rem] font-extrabold leading-[1.55]"
              >
                زیرساخت پایدار
              </h3>
              <p className="mt-3 text-[0.95rem] leading-[2] text-muted">
                استقرار و زیرساخت را طوری تنظیم می‌کنیم که سرویس‌ها در دسترس بمانند و نگهداری
                آن‌ها ساده باشد.
              </p>
              <div className="mt-auto pt-7">
                <UptimeVisual />
              </div>
            </article>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-12">
            <article
              aria-labelledby="support-security"
              className="card card-interactive group overflow-hidden p-6 sm:p-8"
            >
              <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-5">
                  <span className="icon-tile">
                    <ShieldCheck className="size-5" aria-hidden="true" />
                  </span>
                  <h3
                    id="support-security"
                    className="mt-5 text-[1.35rem] font-extrabold leading-[1.55]"
                  >
                    امنیت و به‌روزرسانی
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-[2] text-muted">
                    با به‌روزرسانی‌های امنیتی و بهبودهای فنی، محصول به‌روز و ایمن می‌ماند. وضعیت
                    سیستم را بررسی می‌کنیم تا مشکل پیش از اثرگذاری روی کاربران پیدا شود.
                  </p>
                </div>
                <div className="lg:col-span-7">
                  <SecurityVisual />
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
