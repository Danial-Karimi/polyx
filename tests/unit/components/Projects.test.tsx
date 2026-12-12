import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Projects } from '@/components/sections/Projects';
import type { Project } from '@/types/content';

// Test-only fixture; never added to src/content/projects.ts.
const sample: Project = {
  id: 'fixture',
  name: 'پروژه‌ی آزمایشی',
  description: 'توضیح آزمایشی',
  category: 'وب‌اپلیکیشن',
  technologies: ['Next.js', 'React'],
  status: 'in-progress',
  url: 'https://example.com',
  caseStudyUrl: 'https://example.com/case',
  featured: true,
};

describe('Projects', () => {
  it('renders an intentional empty state with labelled placeholder slots and a CTA', () => {
    render(<Projects items={[]} />);
    expect(screen.getByRole('heading', { level: 2, name: 'پروژه‌های منتخب' })).toBeInTheDocument();
    expect(screen.getAllByText('جایگاه پروژه').length).toBeGreaterThanOrEqual(3);
    expect(screen.getByRole('link', { name: /پروژه‌ی خود را مطرح کنید/ })).toHaveAttribute('href', '#contact');
    expect(document.querySelector('article')).toBeNull();
  });

  it('renders a project card with status, tags and safe external links', () => {
    render(<Projects items={[sample]} />);
    expect(screen.getByRole('heading', { level: 3, name: sample.name })).toBeInTheDocument();
    expect(screen.getByText('در حال توسعه')).toBeInTheDocument();
    expect(screen.getByText('Next.js')).toBeInTheDocument();
    const visit = screen.getByRole('link', { name: /مشاهده‌ی پروژه/ });
    expect(visit).toHaveAttribute('rel', 'noopener noreferrer');
    expect(visit).toHaveAttribute('target', '_blank');
    expect(screen.queryByText('جایگاه پروژه')).toBeNull();
  });

  it('omits optional links when they are not provided', () => {
    render(<Projects items={[{ ...sample, url: undefined, caseStudyUrl: undefined }]} />);
    expect(screen.queryByRole('link', { name: /مشاهده‌ی پروژه/ })).toBeNull();
    expect(screen.queryByRole('link', { name: /مطالعه‌ی موردی/ })).toBeNull();
  });
});
