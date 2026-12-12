import { PageContainer } from '@/components/layout/PageContainer';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <main className="not-found">
      <PageContainer>
        <h1 className="not-found__title">صفحه‌ای که دنبالش بودید پیدا نشد</h1>
        <p className="not-found__text">نشانی را بررسی کنید یا به صفحه‌ی اصلی POLYX برگردید.</p>
        <Button href="/" icon="arrow-end">
          بازگشت به صفحه‌ی اصلی
        </Button>
      </PageContainer>
    </main>
  );
}
