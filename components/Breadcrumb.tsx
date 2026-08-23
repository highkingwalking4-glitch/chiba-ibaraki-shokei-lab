import Link from "next/link";

export function Breadcrumb({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="パンくずリスト" className="text-xs text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => (
          <li key={item.name} className="flex items-center gap-1.5">
            {item.href ? (
              <Link href={item.href} className="hover:text-accent">
                {item.name}
              </Link>
            ) : (
              <span className="text-ink/80">{item.name}</span>
            )}
            {i < items.length - 1 && <span aria-hidden="true">&gt;</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
