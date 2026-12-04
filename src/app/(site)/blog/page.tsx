import type { Metadata } from "next";
import { blog } from "@/lib/media";
import { PageHero } from "@/components/inner/PageHero";
import { CtaBanner } from "@/components/inner/CtaBanner";
import { PostListing } from "@/components/media/PostListing";

export const metadata: Metadata = {
  title: "Blog",
  description: "Guides and explainers on domestic water, wastewater treatment and keeping your system running well.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        compact
        image={{ src: "/images/pages/technology-banner.webp", alt: "", position: "60% 50%" }}
        crumbs={[{ label: "Home", href: "/" }, { label: "Media" }, { label: "Blog" }]}
        title="The Dubhe blog."
        description="Guides and explainers on domestic water, wastewater and keeping your system running well."
      />
      <PostListing posts={blog} base="/blog" filters={["Guides", "Wastewater", "Domestic water", "Maintenance"]} noun={["article", "articles"]} />
      <CtaBanner />
    </>
  );
}
