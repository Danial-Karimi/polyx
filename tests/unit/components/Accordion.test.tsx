import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Accordion } from '@/components/ui/Accordion';

const items = [
  { id: 'a', title: 'سؤال اول', content: <p>پاسخ اول</p> },
  { id: 'b', title: 'سؤال دوم', content: <p>پاسخ دوم</p> },
  { id: 'c', title: 'سؤال سوم', content: <p>پاسخ سوم</p> },
];

describe('Accordion', () => {
  it('renders default-open items expanded and the rest collapsed', () => {
    render(<Accordion items={items} defaultOpen={['a']} />);
    expect(screen.getByRole('button', { name: /سؤال اول/ })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name: /سؤال دوم/ })).toHaveAttribute('aria-expanded', 'false');
  });

  it('toggles on click and wires aria-controls to a labelled region', async () => {
    const user = userEvent.setup();
    render(<Accordion items={items} />);
    const trigger = screen.getByRole('button', { name: /سؤال دوم/ });
    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const panel = document.getElementById(trigger.getAttribute('aria-controls') ?? '');
    expect(panel).toHaveAttribute('role', 'region');
    expect(panel).toHaveAttribute('aria-labelledby', trigger.id);
    expect(panel).not.toHaveAttribute('inert');
    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(panel).toHaveAttribute('inert');
  });

  it('supports Enter/Space and arrow/Home/End focus movement', async () => {
    const user = userEvent.setup();
    render(<Accordion items={items} />);
    const [first, second, third] = screen.getAllByRole('button');
    first!.focus();
    await user.keyboard('{ArrowDown}');
    expect(second).toHaveFocus();
    await user.keyboard('{End}');
    expect(third).toHaveFocus();
    await user.keyboard('{ArrowDown}');
    expect(first).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(first).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard(' ');
    expect(first).toHaveAttribute('aria-expanded', 'false');
  });
});
