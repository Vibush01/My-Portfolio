export default function SectionHeader({ label, index }) {
  return (
    <div className="relative left-1/2 w-[calc(100%+2.5rem)] sm:w-[calc(100%+3rem)] md:w-[860px] -translate-x-1/2 mb-8">
      <span className="absolute left-0 -translate-x-1/2 -bottom-[3px] hidden md:block w-1.5 h-1.5 bg-accent" />
      <span className="absolute right-0 translate-x-1/2 -bottom-[3px] hidden md:block w-1.5 h-1.5 bg-accent" />
      <div className="px-5 sm:px-6 flex items-center justify-between font-mono text-xs uppercase tracking-widest text-muted pb-2">
        <span className="text-accent">› {label}</span>
        {index && <span className="text-dim">[{index}]</span>}
      </div>
      <div className="border-b border-dashed border-border" />
    </div>
  );
}
