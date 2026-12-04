import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/inner/PageHero";
import { CtaBanner } from "@/components/inner/CtaBanner";
import { sectionY } from "@/components/inner/blocks";
import { ProofStrip } from "@/components/technology/shared";
import { Button } from "@/components/ui/Button";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { MediaFrame } from "@/components/motion/MediaFrame";

export const metadata: Metadata = {
  title: "Technology",
  description: "Two technologies, one standard: fully automatic wastewater treatment by Dubhe Merak and gravity-powered domestic water filtration by Dubhe Richus.",
};

const techs = [
  {
    eyebrow: "Dubhe Merak · Wastewater",
    title: "Wastewater treatment",
    body: "Aerobic, anaerobic and physical treatment — automated. MBBR, MBR, FBBR and CPR plants, customised to each site's effluent.",
    href: "/technology/wastewater-treatment",
    cta: "Explore wastewater treatment",
    image: { src: "/images/products/tusker-gold-elephant.webp", alt: "Tusker Gold unit beside an elephant on a misty lake" },
  },
  {
    eyebrow: "Dubhe Richus · Domestic water",
    title: "Domestic water treatment",
    body: "Gravity-powered filtration through natural stone media. No electricity, no added chemicals, and a manual backwash every 5–7 days.",
    href: "/technology/domestic-water-treatment",
    cta: "Explore domestic water treatment",
    image: { src: "/images/pages/technology-banner.webp", alt: "Clear water splashing" },
  },
];

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        image={{ src: "/images/pages/technology-overview-banner.webp", alt: "", position: "70% 50%" }}
        crumbs={[{ label: "Home", href: "/" }, { label: "Technology" }]}
        title="Engineering that removes the problem, not just the symptom."
        description="Two technologies, one idea: treat water the way nature does — with gravity, stone and bacteria — and let automation do the rest."
      />

      <section aria-labelledby="techs-title" className="bg-white">
        <Reveal className={`container-x flex flex-col gap-12 ${sectionY}`}>
          <SectionHeading
            id="techs-title"
            eyebrow="Our technologies"
            title={["Two technologies.", "One standard."]}
            description="Choose a technology to see how it works, where it fits and the systems built on it."
          />
          <ul className="grid gap-8 md:grid-cols-2">
            {techs.map((t) => (
              <li key={t.href} data-reveal className="group flex flex-col bg-mist">
                <MediaFrame parallax={false} className="aspect-[664/400]">
                  <Image src={t.image.src} alt={t.image.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105" />
                </MediaFrame>
                <div className="flex flex-1 flex-col items-start gap-3 p-6 sm:p-10">
                  <Eyebrow>{t.eyebrow}</Eyebrow>
                  <h3 className="font-display text-[32px] leading-10 font-normal">{t.title}</h3>
                  <p className="font-sans text-base leading-7 font-light md:text-lg">{t.body}</p>
                  <Button variant="outline" href={t.href} className="mt-auto translate-y-2">
                    {t.cta}
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <ProofStrip />
      <CtaBanner />
    </>
  );
}
