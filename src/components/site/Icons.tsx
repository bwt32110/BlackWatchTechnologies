export const ICON: Record<string, React.JSX.Element> = {
  app: (<><rect x="7" y="2.5" width="10" height="19" rx="2.5" stroke="currentColor" strokeWidth="1.7" /><path d="M10.5 18.5h3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></>),
  web: (<><rect x="3" y="4" width="18" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.7" /><path d="M3 9h18" stroke="currentColor" strokeWidth="1.7" /></>),
  saas: (<><path d="M12 3l8 4.2-8 4.2-8-4.2L12 3z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /><path d="M4 12.2l8 4.2 8-4.2M4 16.6l8 4.2 8-4.2" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></>),
  seo: (<><circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.7" /><path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" /></>),
  data: (<path d="M4 20V11M9.3 20V4M14.7 20v-6.5M20 20V8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />),
  devops: (<><circle cx="12" cy="12" r="3.1" stroke="currentColor" strokeWidth="1.7" /><path d="M12 2.6v2.6M12 18.8v2.6M2.6 12h2.6M18.8 12h2.6M5.4 5.4l1.9 1.9M16.7 16.7l1.9 1.9M18.6 5.4l-1.9 1.9M7.3 16.7l-1.9 1.9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></>),
  advice: (<><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" /><path d="M9.6 9.4a2.5 2.5 0 114 2.4c-.9.6-1.6 1-1.6 2M12 17.2h.01" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></>),
  shield: (<><path d="M12 2l7 3v6c0 5-3.5 8.5-7 11-3.5-2.5-7-6-7-11V5l7-3z" stroke="currentColor" strokeWidth="1.6" /><path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></>),
  user: (<><circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.6" /><path d="M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6" stroke="currentColor" strokeWidth="1.6" /></>),
  grid: (<><path d="M4 12h16M12 4v16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" /></>),
  pin: (<><path d="M12 21c4-4 7-7.4 7-11a7 7 0 10-14 0c0 3.6 3 7 7 11z" stroke="currentColor" strokeWidth="1.6" /><circle cx="12" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.6" /></>),
  link: (<><path d="M10 13a5 5 0 007 0l2-2a5 5 0 00-7-7l-1 1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /><path d="M14 11a5 5 0 00-7 0l-2 2a5 5 0 007 7l1-1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></>),
  clock: (<><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" /><path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></>),
  phone: (<path d="M5 4h3l2 5-2.5 1.5a11 11 0 005 5L14 13l5 2v3a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />),
  mail: (<><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" /><path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.6" /></>),
  wa: (<path d="M12 3a9 9 0 00-7.7 13.6L3 21l4.5-1.3A9 9 0 1012 3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />),
  globe: (<><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" /><path d="M3 12h18M12 3a14 14 0 010 18 14 14 0 010-18z" stroke="currentColor" strokeWidth="1.4" /></>),
  arrow: (<path d="M7 17L17 7M17 7H9M17 7v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />),
};

export function Ic({ k, s = 20 }: { k: string; s?: number }) {
  return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden>{ICON[k]}</svg>;
}
