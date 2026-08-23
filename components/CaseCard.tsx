import type { CaseExample } from "@/data/cases";
import { CaseIcon } from "@/components/CaseIcon";

export function CaseCard({ item }: { item: CaseExample }) {
  return (
    <div className="rounded-xl border border-line bg-surface overflow-hidden flex flex-col">
      <div className="relative aspect-[4/3] bg-secondary/10 flex items-center justify-center text-secondary">
        <CaseIcon icon={item.icon} />
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <p className="font-bold text-primary">{item.title}</p>
        <p className="mt-2 text-[13px] text-ink/80 leading-relaxed">{item.summary}</p>

        <p className="mt-4 text-[11px] font-bold text-muted tracking-wide">引継ぎ対象例</p>
        <p className="mt-1 text-[12.5px] text-ink/75 leading-relaxed">{item.assets.join("・")}</p>

        <p className="mt-3 text-[11px] font-bold text-muted tracking-wide">承継後の可能性</p>
        <p className="mt-1 text-[12.5px] text-ink/75 leading-relaxed">{item.potential.join("・")}</p>
      </div>
    </div>
  );
}
