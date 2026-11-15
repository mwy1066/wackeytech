export type IconName = "arrow" | "diagonal" | "web" | "stack" | "search" | "signal" | "check" | "plus" | "close" | "menu" | "globe" | "code" | "spark";
const paths: Record<IconName, React.ReactNode> = {
  arrow: <><path d="M4 12h15M13 5l7 7-7 7" /></>,
  diagonal: <><path d="M6 18 18 6M6 6h12v12" /></>,
  web: <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 9h18M7 6.5h.01M10 6.5h.01M8 13l-2 2 2 2M16 13l2 2-2 2M13 12l-2 6" /></>,
  stack: <><path d="m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5" /></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5M7.5 12l2-3 2 2 2-3" /></>,
  signal: <><path d="M4 20h16M6 16v-5M12 16V7M18 16V3" /><circle cx="6" cy="8" r="1" /><path d="m4 5 4-3M17 20h.01" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  globe: <><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></>,
  code: <><path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 3l-4 18" /></>,
  spark: <><path d="m12 2 2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7L12 2Z" /></>,
};
export function Icon({ name, size = 22, className = "" }: { name: IconName; size?: number; className?: string }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
export function BrandMark({ className = "" }: { className?: string }) {
  return <svg className={className} width="36" height="34" viewBox="0 0 36 34" aria-hidden="true" fill="none"><path d="m2 6 7 22h6l4-13 4 13h6l6-22h-7l-3 13-4-13h-5l-4 13L9 6H2Z" fill="currentColor" /></svg>;
}
