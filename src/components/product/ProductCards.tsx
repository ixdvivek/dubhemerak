import Image from "next/image";
import clsx from "clsx";
import { Button } from "@/components/ui/Button";
import { MediaFrame } from "@/components/motion/MediaFrame";

export type ProductCardData = {
  name: string;
  spec: string;
  href: string;
  image: { src: string; alt: string };
  meta?: { label: string; value: string };
};

export const domesticCards: ProductCardData[] = [
  { name: "Medium", spec: "1,250 L/day · up to 1,500 sq ft single-storey house", href: "/products/medium", image: { src: "/images/products/thumb-medium.webp", alt: "Dubhe Richus Medium twin-cylinder filter in a black frame" } },
  { name: "Standard", spec: "2,500 L/day · up to 3,500 sq ft double-storey house", href: "/products/standard", image: { src: "/images/richus-standard.webp", alt: "Twin-cylinder Dubhe Richus Standard filter against a sunlit wall" } },
  { name: "Commercial", spec: "Customised design · apartments, hotels, hospitals", href: "/products/commercial", image: { src: "/images/products/thumb-commercial.webp", alt: "Dubhe Richus Commercial multi-cylinder system" } },
];

export const wastewaterCards: ProductCardData[] = [
  {
    name: "Bayaweaver",
    spec: "No added chemicals · low maintenance · fully automatic AI",
    href: "/products/bayaweaver",
    image: { src: "/images/products/thumb-bayaweaver.webp", alt: "Bayaweaver 0724 unit with its electric connector against a sunlit wall" },
    meta: { label: "Models", value: "0724 – 5024" },
  },
  {
    name: "Tusker Gold",
    spec: "Heavy-duty sewage treatment · fully automatic AI system",
    href: "/products/tusker-gold",
    image: { src: "/images/products/thumb-tusker-gold.webp", alt: "Tusker Gold membrane bioreactor unit standing in still water" },
    meta: { label: "Model", value: "1724" },
  },
  {
    name: "Narwhal Steller",
    spec: "Effluent treatment plant · MBR technology",
    href: "/products/narwhal-steller",
    image: { src: "/images/products/thumb-narwhal-steller.webp", alt: "Narwhal Steller treatment plant on still water under a blue sky" },
    meta: { label: "Model", value: "2524" },
  },
];

/** Three-up product card grid used on the Technology pages. */
export function ProductCards({ cards, dark }: { cards: ProductCardData[]; dark?: boolean }) {
  return (
    <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => (
        <li key={card.name} data-reveal className={clsx("group flex flex-col", dark ? "border border-white/10 bg-white/4" : "bg-[#f4f5f7]")}>
          <MediaFrame parallax={false} className="aspect-[432/380]">
            <Image
              src={card.image.src}
              alt={card.image.alt}
              fill
              sizes="(min-width: 1024px) 432px, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105"
            />
          </MediaFrame>
          <div className="flex flex-1 flex-col gap-3 p-8">
            <h3 className={clsx("font-display text-[32px] leading-10 font-normal", dark && "text-white")}>{card.name}</h3>
            <p className={clsx("font-sans text-base leading-6 font-light", dark ? "text-white/75" : "text-black/75")}>{card.spec}</p>
            {card.meta ? (
              <div className="relative mt-auto flex items-center justify-between gap-4 pt-4">
                <span aria-hidden data-line className={clsx("absolute inset-x-0 top-0 h-px", dark ? "bg-white/12" : "bg-black/10")} />
                <div>
                  <p className={clsx("font-sans text-xs leading-4 tracking-[1px] uppercase", dark ? "text-white/60" : "text-black/55")}>{card.meta.label}</p>
                  <p className={clsx("font-display text-[22px] leading-7", dark && "text-white")}>{card.meta.value}</p>
                </div>
                <Button variant={dark ? "outline-light" : "outline"} href={card.href}>
                  Explore
                </Button>
              </div>
            ) : (
              <div className="mt-auto pt-1">
                <Button variant={dark ? "outline-light" : "outline"} href={card.href}>
                  Explore
                </Button>
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
