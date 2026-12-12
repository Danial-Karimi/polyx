import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ContactForm } from '@/components/sections/ContactForm';

async function fillValid(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('نام و نام خانوادگی'), 'علی رضایی');
  await user.type(screen.getByLabelText('ایمیل'), 'ali@example.com');
  await user.selectOptions(screen.getByLabelText('نوع پروژه'), 'ai-ml');
  await user.type(screen.getByLabelText('شرح پروژه'), 'می‌خواهیم یک پلتفرم مدیریت سفارش بسازیم.');
}

describe('ContactForm', () => {
  it('shows an error for every empty field and focuses the first one', async () => {
    const user = userEvent.setup();
    render(<ContactForm destination={null} />);
    await user.click(screen.getByRole('button', { name: 'بررسی پیام' }));
    expect(document.querySelectorAll('.field__error')).toHaveLength(4);
    expect(screen.getByLabelText('نام و نام خانوادگی')).toHaveFocus();
    expect(screen.getByLabelText('نام و نام خانوادگی')).toHaveAttribute('aria-invalid', 'true');
  });

  it('with no destination: says nothing was sent, keeps the content, never claims success', async () => {
    const user = userEvent.setup();
    const onDraft = vi.fn();
    render(<ContactForm destination={null} onDraft={onDraft} />);
    await fillValid(user);
    await user.click(screen.getByRole('button', { name: 'بررسی پیام' }));
    const status = screen.getByRole('status');
    expect(status).toHaveTextContent('پیکربندی نشده است');
    expect(status).toHaveTextContent('ارسال نشد');
    expect(status.textContent).not.toMatch(/موفق/);
    expect(onDraft).not.toHaveBeenCalled();
    expect(screen.getByLabelText('نام و نام خانوادگی')).toHaveValue('علی رضایی');
    expect(screen.getByRole('button', { name: 'کپی متن پیام' })).toBeInTheDocument();
  });

  it('with a destination: opens a mailto draft, keeps the form, and says it is not sent yet', async () => {
    const user = userEvent.setup();
    const onDraft = vi.fn();
    render(<ContactForm destination="hello@polyx.example" onDraft={onDraft} />);
    await fillValid(user);
    await user.click(screen.getByRole('button', { name: 'آماده‌سازی پیش‌نویس ایمیل' }));
    expect(onDraft).toHaveBeenCalledTimes(1);
    expect(onDraft.mock.calls[0]?.[0]).toMatch(/^mailto:hello@polyx\.example\?subject=/);
    expect(screen.getByRole('status')).toHaveTextContent('فرستاده نشده است');
    expect(screen.getByLabelText('ایمیل')).toHaveValue('ali@example.com');
  });

  it('clears an error live once the field becomes valid after the first attempt', async () => {
    const user = userEvent.setup();
    render(<ContactForm destination={null} />);
    await user.click(screen.getByRole('button', { name: 'بررسی پیام' }));
    await user.type(screen.getByLabelText('نام و نام خانوادگی'), 'علی رضایی');
    expect(screen.getByLabelText('نام و نام خانوادگی')).toHaveAttribute('aria-invalid', 'false');
  });
});
