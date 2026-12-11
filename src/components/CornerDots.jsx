export default function CornerDots() {
  return (
    <>
      <span className="pointer-events-none absolute -top-[3px] -left-[3px] w-1.5 h-1.5 bg-accent" />
      <span className="pointer-events-none absolute -top-[3px] -right-[3px] w-1.5 h-1.5 bg-accent" />
      <span className="pointer-events-none absolute -bottom-[3px] -left-[3px] w-1.5 h-1.5 bg-accent" />
      <span className="pointer-events-none absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 bg-accent" />
    </>
  );
}
