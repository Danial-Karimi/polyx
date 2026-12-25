import { FaqBlock } from "@/components/blocks/faq";
import { FAQ_ITEMS } from "@/lib/content";

export function Faq() {
  return (
    <FaqBlock
      eyebrow="پرسش‌ها"
      title="پاسخ پرسش‌های رایج."
      description="اگر پاسخ پرسش‌تان اینجا نیست، از بخش تماس بپرسید و درباره‌ی پروژه‌تان بنویسید."
      items={FAQ_ITEMS.map((item) => ({
        id: item.id,
        title: item.question,
        content: item.answer,
      }))}
    />
  );
}
