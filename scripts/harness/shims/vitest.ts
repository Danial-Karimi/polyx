// Minimal vitest-compatible runner (describe/it/expect) so the pure-logic suites can execute where Vitest is not installed.
// This is NOT Vitest: it supports only the matchers used by tests/unit/*.test.ts that carry no DOM dependency.
import { isDeepStrictEqual } from 'node:util';

interface Case { name: string; fn: () => void | Promise<void> }
const stack: string[] = [];
export const cases: Case[] = [];

export function describe(name: string, fn: () => void) { stack.push(name); fn(); stack.pop(); }
export function it(name: string, fn: () => void | Promise<void>) { cases.push({ name: [...stack, name].join(' > '), fn }); }
export const test = it;

const show = (v: unknown) => { try { return typeof v === 'string' ? JSON.stringify(v).slice(0, 120) : JSON.stringify(v)?.slice(0, 120) ?? String(v); } catch { return String(v); } };

function matchers(actual: unknown, negate: boolean) {
  const check = (pass: boolean, msg: string) => { if (pass === negate) throw new Error(`${negate ? 'NOT ' : ''}${msg}`); };
  return {
    toBe: (e: unknown) => check(Object.is(actual, e), `expected ${show(actual)} to be ${show(e)}`),
    toEqual: (e: unknown) => check(isDeepStrictEqual(actual, e), `expected ${show(actual)} to equal ${show(e)}`),
    toBeNull: () => check(actual === null, `expected ${show(actual)} to be null`),
    toBeTruthy: () => check(Boolean(actual), `expected ${show(actual)} to be truthy`),
    toContain: (e: unknown) => check(typeof actual === 'string' ? actual.includes(String(e)) : Array.isArray(actual) && actual.includes(e), `expected ${show(actual)} to contain ${show(e)}`),
    toHaveLength: (n: number) => check((actual as { length: number })?.length === n, `expected length ${(actual as { length: number })?.length} to be ${n}`),
    toBeGreaterThan: (n: number) => check((actual as number) > n, `expected ${show(actual)} > ${n}`),
    toBeLessThan: (n: number) => check((actual as number) < n, `expected ${show(actual)} < ${n}`),
    toMatch: (re: RegExp) => check(re.test(String(actual)), `expected ${show(actual)} to match ${re}`),
  };
}
export function expect(actual: unknown) {
  return { ...matchers(actual, false), not: matchers(actual, true) };
}
