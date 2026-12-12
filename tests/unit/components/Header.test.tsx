import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Header } from '@/components/layout/Header';
import { navigation } from '@/content';

describe('Header', () => {
  it('renders the logo link, every navigation anchor and the collaboration CTA', () => {
    render(<Header />);
    expect(screen.getByRole('link', { name: /POLYX/ })).toHaveAttribute('href', '#top');
    const main = screen.getByRole('navigation', { name: 'ناوبری اصلی' });
    for (const item of navigation) {
      expect(main.querySelector(`a[href="${item.href}"]`)).not.toBeNull();
    }
    expect(screen.getAllByRole('link', { name: 'شروع همکاری' })[0]).toHaveAttribute('href', '#contact');
  });

  it('opens and closes the mobile menu with the toggle and Escape, restoring focus', async () => {
    const user = userEvent.setup();
    render(<Header />);
    const toggle = screen.getByRole('button', { name: 'باز کردن منو' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await user.click(toggle);
    expect(screen.getByRole('button', { name: 'بستن منو' })).toHaveAttribute('aria-expanded', 'true');
    expect(document.getElementById('mobile-menu')).not.toHaveAttribute('hidden');
    await user.keyboard('{Escape}');
    expect(screen.getByRole('button', { name: 'باز کردن منو' })).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('button', { name: 'باز کردن منو' })).toHaveFocus();
  });

  it('closes the mobile menu after choosing a link', async () => {
    const user = userEvent.setup();
    render(<Header />);
    await user.click(screen.getByRole('button', { name: 'باز کردن منو' }));
    const mobile = screen.getByRole('navigation', { name: 'ناوبری موبایل' });
    await user.click(mobile.querySelector('a[href="#team"]')!);
    expect(screen.getByRole('button', { name: 'باز کردن منو' })).toHaveAttribute('aria-expanded', 'false');
  });
});
