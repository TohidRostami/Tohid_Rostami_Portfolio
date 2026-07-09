export function SectionEyebrow({ children }: { children: string }) {
  return (
    <span
      dir="ltr"
      className="inline-flex items-center gap-2 rounded-full border border-rust/50 bg-bark/60 px-3 py-1 font-mono text-[12px] sm:text-[13px] tracking-tight text-amber"
    >
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-amber/80" />
      {children}
    </span>
  );
}
