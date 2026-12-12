import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/env', () => ({ siteUrl: 'https://polyx.example', contactEmail: 'hello@polyx.example' }));

import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/layout/Footer';

describe('with a configured contact email', () => {
  it('shows the address in the contact section and the footer as mailto links', () => {
    render(
      <>
        <Contact />
        <Footer />
      </>,
    );
    const links = screen.getAllByRole('link', { name: 'hello@polyx.example' });
    expect(links).toHaveLength(2);
    for (const l of links) expect(l).toHaveAttribute('href', 'mailto:hello@polyx.example');
    expect(screen.queryByText('نشانی ایمیل تیم هنوز تنظیم نشده است.')).toBeNull();
    expect(screen.getByRole('button', { name: 'آماده‌سازی پیش‌نویس ایمیل' })).toBeInTheDocument();
  });
});
