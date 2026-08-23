import type { CaseExample } from "@/data/cases";

const props = {
  width: 40,
  height: 40,
  viewBox: "0 0 40 40",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function ZakkaIcon() {
  return (
    <svg {...props} aria-hidden="true">
      <rect x="10" y="15" width="20" height="16" rx="1.5" />
      <path d="M10 21h20" />
      <path d="M15 15v-2a5 5 0 0 1 10 0v2" />
      <path d="M20 21v6" />
    </svg>
  );
}

function TeishokuIcon() {
  return (
    <svg {...props} aria-hidden="true">
      <path d="M9 20a11 11 0 0 0 22 0" />
      <path d="M9 20h22" />
      <path d="M12 20a8 8 0 0 1 16 0" />
      <path d="M28 12l4-4" />
      <path d="M31 9l3 3" />
    </svg>
  );
}

function IzakayaIcon() {
  return (
    <svg {...props} aria-hidden="true">
      <path d="M17 9h6l1.5 8a4.5 4.5 0 0 1-9 0z" />
      <path d="M20 17v14" />
      <path d="M14 31h12" />
      <path d="M17.5 12.5h5" />
    </svg>
  );
}

function KoumutenIcon() {
  return (
    <svg {...props} aria-hidden="true">
      <path d="M8 20 20 10l12 10" />
      <path d="M11 18v13h18V18" />
      <path d="M17 31v-8h6v8" />
    </svg>
  );
}

const icons: Record<CaseExample["icon"], () => React.ReactElement> = {
  zakka: ZakkaIcon,
  teishoku: TeishokuIcon,
  izakaya: IzakayaIcon,
  koumuten: KoumutenIcon,
};

export function CaseIcon({ icon }: { icon: CaseExample["icon"] }) {
  const Icon = icons[icon];
  return <Icon />;
}
