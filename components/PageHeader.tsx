export function PageHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
}) {
  return (
    <div className="border-b border-line bg-surface">
      <div className="container-page py-14 md:py-16 text-center">
        {eyebrow && <p className="mb-2 text-xs font-bold tracking-[0.15em] text-accent">{eyebrow}</p>}
        <h1 className="text-2xl md:text-4xl font-bold text-primary">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl mx-auto text-[15px] leading-loose text-ink/85">{lead}</p>}
      </div>
    </div>
  );
}
