export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`mb-10 ${align === "center" ? "text-center mx-auto max-w-2xl" : ""}`}>
      {eyebrow && (
        <p className="mb-2 text-xs font-bold tracking-[0.15em] text-accent">{eyebrow}</p>
      )}
      <h2 className="text-2xl md:text-3xl font-bold text-primary">{title}</h2>
      {lead && <p className="mt-4 text-[15px] leading-loose text-muted">{lead}</p>}
    </div>
  );
}
