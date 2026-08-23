import Image from "next/image";

export function RegionBanner() {
  return (
    <div className="relative h-56 md:h-72 w-full overflow-hidden">
      <Image
        src="/images/area/sawara-paddy.jpg"
        alt="千葉県香取市の水田地帯"
        fill
        sizes="100vw"
        className="object-cover"
        priority={false}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/70 via-primary-dark/10 to-transparent" />
      <div className="absolute bottom-4 left-5 md:left-8 text-white">
        <p className="text-xs md:text-sm font-bold tracking-wide">千葉県香取市の水田地帯</p>
      </div>
      <p className="absolute bottom-2 right-3 text-[10px] text-white/70">
        Photo: Angie from Sawara, Chiba (CC BY 2.0)
      </p>
    </div>
  );
}
