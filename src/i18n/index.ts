import { en } from './en';

const dict: Record<string, string> = en;
export type StringKey = keyof typeof en;

export function t(key: string, vars?: Record<string, string | number>): string {
  let s = dict[key] ?? en[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
  return s;
}
