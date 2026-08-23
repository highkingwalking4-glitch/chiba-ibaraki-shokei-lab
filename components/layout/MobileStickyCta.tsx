import Link from "next/link";

export function MobileStickyCta() {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-line bg-paper/95 backdrop-blur px-4 py-3">
      <Link
        href="/contact"
        className="block w-full rounded-lg bg-accent py-3.5 text-center text-[15px] font-bold text-white"
      >
        初回無料相談をする
      </Link>
    </div>
  );
}
