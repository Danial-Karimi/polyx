import { renderToString } from 'react-dom/server';
import { SitePage } from '@/components/SitePage';

export function render(): string {
  return renderToString(<SitePage />);
}
