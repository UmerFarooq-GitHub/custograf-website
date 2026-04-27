export default function SectionDivider() {
  return (
    <div className="pointer-events-none relative">
      <div className="h-10 bg-gradient-to-b from-transparent via-neutral-100/70 to-transparent" />
      <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-neutral-200 to-transparent" />
    </div>
  );
}
