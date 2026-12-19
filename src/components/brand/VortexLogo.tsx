export function VortexLogo({ compact = false }: { compact?: boolean }) {
  return <span className="inline-flex items-center gap-2" aria-label="VORTEX AI">
    <svg viewBox="0 0 36 36" role="img" aria-hidden="true" className="h-8 w-8 shrink-0">
      <defs><linearGradient id="vortex-gradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--accent-strong)"/><stop offset="1" stopColor="var(--accent)"/></linearGradient></defs>
      <path d="M18 3 32 11v14L18 33 4 25V11L18 3Z" fill="none" stroke="url(#vortex-gradient)" strokeWidth="1.5"/>
      <path d="m10 11 8 15 8-15M12 15h12" fill="none" stroke="url(#vortex-gradient)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    {!compact && <span className="font-semibold tracking-[.16em]">VORTEX <span className="text-[var(--accent)]">AI</span></span>}
  </span>;
}
