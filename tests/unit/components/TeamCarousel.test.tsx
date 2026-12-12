import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { TeamCarousel } from '@/components/sections/TeamCarousel';
import { teamMembers } from '@/content';

const track = (c: HTMLElement) => c.querySelector<HTMLElement>('.carousel__track')!;
const live = (c: HTMLElement) => c.querySelector('[aria-live]')!.textContent ?? '';

function setup() {
  const user = userEvent.setup();
  const { container } = render(
    <div dir="rtl">
      <TeamCarousel members={teamMembers} />
    </div>,
  );
  return { user, container };
}

describe('TeamCarousel', () => {
  it('is a labelled carousel with one active slide and the others inert', () => {
    const { container } = setup();
    expect(screen.getByRole('region', { name: 'اعضای تیم' })).toHaveAttribute('aria-roledescription', 'carousel');
    const slides = container.querySelectorAll('.carousel__slide');
    expect(slides).toHaveLength(3);
    expect(slides[0]).not.toHaveAttribute('inert');
    expect(slides[1]).toHaveAttribute('inert');
    expect(slides[2]).toHaveAttribute('aria-hidden', 'true');
  });

  it('moves with next/previous and wraps around', async () => {
    const { user, container } = setup();
    await user.click(screen.getByRole('button', { name: 'عضو بعدی' }));
    expect(track(container).style.getPropertyValue('--index')).toBe('1');
    expect(live(container)).toContain('محمد صادق تولایی');
    await user.click(screen.getByRole('button', { name: 'عضو قبلی' }));
    await user.click(screen.getByRole('button', { name: 'عضو قبلی' }));
    expect(track(container).style.getPropertyValue('--index')).toBe('2');
  });

  it('follows visual direction on the keyboard in RTL (ArrowLeft = next)', async () => {
    const { user, container } = setup();
    screen.getByRole('button', { name: 'عضو بعدی' }).focus();
    await user.keyboard('{ArrowLeft}');
    expect(track(container).style.getPropertyValue('--index')).toBe('1');
    await user.keyboard('{ArrowRight}');
    expect(track(container).style.getPropertyValue('--index')).toBe('0');
  });

  it('jumps through the pager and marks the current member', async () => {
    const { user, container } = setup();
    await user.click(screen.getByRole('button', { name: /ابوالفضل صادقیان/ }));
    expect(track(container).style.getPropertyValue('--index')).toBe('2');
    expect(screen.getByRole('button', { name: /ابوالفضل صادقیان/ })).toHaveAttribute('aria-current', 'true');
  });

  it('shows editable placeholders instead of invented details', () => {
    const { container } = setup();
    expect(container.querySelectorAll('.carousel__slide:not([inert]) [data-placeholder="true"]').length).toBeGreaterThan(1);
    expect(container.querySelector('.team-card__links')).toBeNull();
  });
});
