import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ServiceExplorer } from '@/components/sections/ServiceExplorer';
import { services } from '@/content';

describe('ServiceExplorer', () => {
  it('exposes three tabs, selects the first, and shows exactly one panel', () => {
    render(<ServiceExplorer services={services} />);
    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(3);
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[1]).toHaveAttribute('tabindex', '-1');
    expect(screen.getAllByRole('tabpanel')).toHaveLength(1);
  });

  it('switches panels on click and with arrow, Home and End keys', async () => {
    const user = userEvent.setup();
    render(<ServiceExplorer services={services} />);
    const tabs = screen.getAllByRole('tab');
    await user.click(tabs[1]!);
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveAccessibleName(services[1]!.title);
    await user.keyboard('{ArrowDown}');
    expect(tabs[2]).toHaveFocus();
    await user.keyboard('{ArrowDown}');
    expect(tabs[0]).toHaveFocus();
    await user.keyboard('{End}');
    expect(tabs[2]).toHaveAttribute('aria-selected', 'true');
    await user.keyboard('{Home}');
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
  });
});
