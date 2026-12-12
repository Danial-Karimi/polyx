// Executes tests/unit/{contact,format-jsonld,content}.test.ts under the minimal shim. See TEST_REPORT.md for scope.
import { createRequire } from 'node:module';
import path from 'node:path';
import { mkdirSync } from 'node:fs';

const requireEsm = createRequire(import.meta.url);
const { build } = requireEsm(process.env.ESBUILD_PATH ?? 'esbuild');
const root = path.resolve(import.meta.dirname, '../..');
const out = path.join(root, '.harness-out/unit');
mkdirSync(out, { recursive: true });
const files = ['contact', 'format-jsonld', 'content'];
let pass = 0, fail = 0;

for (const f of files) {
  const { cases } = await (async () => {
    // re-bundle with the shim exported so the runner can read its registry
    const entry = path.join(out, `${f}.entry.mjs`);
    const { writeFileSync } = await import('node:fs');
    writeFileSync(entry, `import './../../tests/unit/${f}.test.ts'; export { cases } from '${path.join(import.meta.dirname, 'shims/vitest.ts').replace(/\\/g, '/')}';`);
    const outfile = path.join(out, `${f}.run.cjs`);
    await build({ entryPoints: [entry], outfile, bundle: true, platform: 'node', format: 'cjs', logLevel: 'warning', alias: { '@': path.join(root, 'src'), vitest: path.join(import.meta.dirname, 'shims/vitest.ts') }, define: { __dirname: JSON.stringify(path.join(root, 'tests/unit')) }, external: ['node:*'] });
    return requireEsm(outfile);
  })();
  console.log(`\n== ${f}.test.ts (${cases.length} cases)`);
  for (const c of cases) {
    try { await c.fn(); pass++; console.log(`  PASS ${c.name}`); }
    catch (e) { fail++; console.log(`  FAIL ${c.name}\n       ${e.message}`); }
  }
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
