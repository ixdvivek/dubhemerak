import type { Metadata } from "next";
import { PageHero } from "@/components/inner/PageHero";
import { CtaBanner } from "@/components/inner/CtaBanner";
import { CheckList, Split, SplitText, VideoPlaceholder, sectionY } from "@/components/inner/blocks";
import { CycleBand, ProofStrip } from "@/components/technology/shared";
import { ProductCards, wastewaterCards } from "@/components/product/ProductCards";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Wastewater treatment technology",
  description: "How Dubhe Merak plants treat sewage and effluent with MBBR, MBR, FBBR and CPR technologies and a fully automatic AI system.",
};

export default function WastewaterTechPage() {
  return (
    <>
      <PageHero
        image={{ src: "/images/tusker-gold-2026.webp", alt: "", position: "65% 50%" }}
        crumbs={[{ label: "Home", href: "/" }, { label: "Technology", href: "/technology" }, { label: "Wastewater treatment" }]}
        title="Wastewater treatment, fully automated."
        description="How Dubhe Merak plants treat sewage and effluent with MBBR, MBR, FBBR and CPR — automatically, with treated water ready for reuse on site."
      />

      <CycleBand
        id="process-title"
        title={["The treatment", "process."]}
        description="Four things every Dubhe Merak plant does on its own — from raw sewage to water that can be reused on site."
        steps={[
          { step: "01 · Operation", value: "24/7", title: "Fully automatic", body: "AI-assisted control, minimal operator input" },
          { step: "02 · Treatment", value: "MBR", title: "Membrane bioreactor", body: "Aerobic and anaerobic stages" },
          { step: "03 · Output", value: "Reuse", title: "Treated-water reuse", body: "For flushing and landscaping, subject to site norms" },
          { step: "04 · Footprint", value: "Skid", title: "Skid-mounted", body: "Compact and relocatable by crane" },
        ]}
      />

      <Split
        id="how"
        textFirst
        label="Wastewater technology"
        className="bg-mist"
        media={<VideoPlaceholder src="/images/pages/technology-wastewater-video.webp" label="MBR treatment explainer" />}
      >
        <SplitText
          eyebrow="Wastewater & effluent · Dubhe Merak"
          title="Aerobic, anaerobic and physical treatment —"
          accent="automated."
          body="Bayaweaver, Tusker Gold and Narwhal Steller use moving bed biofilm reactor (MBBR), membrane bioreactor (MBR), fluidised bed bioreactor (FBBR) and CPR technologies with a fully automatic AI system, delivering quick, reliable results through efficient aerobic bacterial treatment."
        >
          <CheckList
            items={[
              "Designed to help meet discharge norms",
              "Relocatable systems that occupy minimal space",
              "Low-odour, enclosed treatment",
              "Fully automatic or semi-automatic options",
            ]}
          />
        </SplitText>
      </Split>

      <section aria-labelledby="systems-title" className="bg-[#080e16] text-white">
        <Reveal className={`container-x flex flex-col gap-12 ${sectionY}`}>
          <SectionHeading id="systems-title" eyebrow="Systems using this technology" title={["Bayaweaver, Tusker Gold", "& Narwhal Steller."]} description="Fully automatic, AI-assisted treatment plants — each with its own identity and model line-up." tone="dark" width={960} />
          <ProductCards cards={wastewaterCards} dark />
        </Reveal>
      </section>

      <ProofStrip />
      <CtaBanner />
    </>
  );
}
