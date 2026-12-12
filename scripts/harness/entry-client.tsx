import { hydrateRoot } from 'react-dom/client';
import { SitePage } from '@/components/SitePage';

const root = document.getElementById('root');
if (root) {
  hydrateRoot(root, <SitePage />, {
    onRecoverableError: (e) => console.error('HYDRATION_RECOVERABLE', String((e as Error).message ?? e)),
  });
  (window as unknown as { __hydrated: boolean }).__hydrated = true;
}
