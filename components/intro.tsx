import { Layers, MessagesSquare, Workflow } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { FeaturesBlock, type Feature } from "@/components/blocks/features";
import { SectionLabel } from "@/components/section-label";

const PRINCIPLES: Feature[] = [
  {
    icon: Layers,
    title: "معماری پیش از پیاده‌سازی",
    description:
      "ساختار داده، مرز سرویس‌ها و مسیر رشد سیستم را قبل از نوشتن کد مشخص می‌کنیم.",
  },
  {
    icon: Workflow,
    title: "انتخاب ابزار بر اساس مسئله",
    description:
      "بین Next.js، NestJS، Laravel، Go، Python و Flutter گزینه‌ای را برمی‌گزینیم که برای همان بخش از سیستم مناسب‌تر است.",
  },
  {
    icon: MessagesSquare,
    title: "تحویل شفاف",
    description: "در هر مرحله می‌دانید چه چیزی ساخته شده، چه چیزی در جریان است و قدم بعدی چیست.",
  },
];

export function Intro() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-bg py-20 sm:py-24 lg:py-32">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <SectionLabel>رویکرد ما</SectionLabel>
          <h2
            id="about-title"
            className="mt-5 text-[clamp(1.85rem,3.6vw,2.85rem)] font-extrabold leading-[1.5]"
          >
            نرم‌افزار خوب از فهم درست مسئله شروع می‌شود، نه از انتخاب فریم‌ورک.
          </h2>
          <div className="mt-6 space-y-5 text-[1.0125rem] leading-[2.05] text-muted">
            <p>
              POLYX روی ساخت نرم‌افزار سفارشی، وب‌اپلیکیشن، سامانه‌های یکپارچه و محصولات هوشمند
              تمرکز دارد. خروجی کار باید در استفاده‌ی روزمره جواب بدهد؛ نه فقط در ارائه خوب به
              نظر برسد.
            </p>
            <p>
              کار را با کدنویسی شروع نمی‌کنیم. اول مسئله، محدوده و معماری را روشن می‌کنیم؛ بعد
              می‌سازیم، آزمایش می‌کنیم و پس از تحویل هم مسیر بهبود را ادامه می‌دهیم.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
          <FeaturesBlock features={PRINCIPLES} columns={1} />
        </Reveal>
      </div>
    </section>
  );
}
