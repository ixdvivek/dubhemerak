import type { Metadata } from "next";
import Image from "next/image";
import { calLink, company, contact } from "@/lib/content";
import { PageHero } from "@/components/inner/PageHero";
import { EnquiryForm } from "@/components/inner/EnquiryForm";
import { ServiceRequestForm } from "@/components/forms/ServiceRequestForm";
import { MapEmbed } from "@/components/inner/MapEmbed";
import { sectionY } from "@/components/inner/blocks";
import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: `Send Dubhe Merak an enquiry, request a service visit, call ${contact.phoneDisplay} or message us on WhatsApp. Commercial enquiries get a response within one business day.`,
};

const label = "font-sans text-xs leading-4 font-semibold tracking-[1.5px] text-brand uppercase";

export default function ContactPage() {
  return (
    <>
      <PageHero
        image={{ src: "/images/pages/contact-banner.webp", alt: "", position: "45% 50%" }}
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        title="Tell us what you're solving for."
        description="Private commercial enquiries — hospitals, hotels, small businesses — get a response within one business day."
      />

      <section id="contact" aria-labelledby="enquiry-title" className="scroll-mt-24 bg-white">
        <Reveal className={`container-x grid gap-12 lg:grid-cols-[760fr_504fr] lg:gap-24 ${sectionY}`}>
          <div className="flex flex-col gap-6">
            <Eyebrow data-reveal>Enquiry form</Eyebrow>
            <h2 id="enquiry-title" data-reveal className="-mt-4 font-display text-[clamp(1.875rem,1.2rem+2vw,2.5rem)] leading-[1.3]">
              Send us an enquiry
            </h2>
            <p data-reveal className="-mt-2 mb-2 font-sans text-base leading-6 font-light md:text-lg">
              Share a few details and the right specialist will get back to you.
            </p>
            <div data-reveal>
              <EnquiryForm />
            </div>
          </div>

          <aside data-reveal aria-label="Contact details" className="flex h-fit flex-col gap-7 bg-[#080e16] px-6 py-10 text-white sm:px-10 sm:py-12">
            <div className="flex flex-col gap-2">
              <p className={label}>Visit us</p>
              <address className="font-display text-[22px] leading-[30px] font-light not-italic">
                {company.address.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </div>
            <span aria-hidden className="h-px bg-white/12" />
            <div className="flex flex-col gap-2">
              <p className={label}>Email</p>
              <a href={`mailto:${contact.email}`} className="font-display text-[22px] leading-[30px] font-light hover:text-brand">
                {contact.email}
              </a>
            </div>
            <div className="flex flex-col gap-2">
              <p className={label}>Call</p>
              <a href={contact.phoneHref} className="font-display text-[22px] leading-[30px] text-brand hover:text-white">
                {contact.phoneDisplay}
              </a>
              <p className="font-sans text-sm leading-5 text-white/55">{company.hours}</p>
            </div>
            <div>
              <Button
                variant="outline-light"
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                bareIcon={<Image src="/images/icons/icon-whatsapp.svg" alt="" width={24} height={24} />}
              >
                WhatsApp us directly
              </Button>
            </div>
            <span aria-hidden className="h-px bg-white/12" />
            <div className="flex flex-col gap-3">
              <p className={label}>Follow us</p>
              <SocialLinks />
            </div>
            <span aria-hidden className="h-px bg-white/12" />
            <dl className="grid gap-3 font-sans text-sm leading-5 text-white/60">
              <div>
                <dt className="text-white/40">Company</dt>
                <dd className="text-white/80">{company.legalName}</dd>
              </div>
              <div>
                <dt className="text-white/40">CIN</dt>
                <dd className="text-white/80">{company.cin}</dd>
              </div>
              <div>
                <dt className="text-white/40">GSTIN</dt>
                <dd className="text-white/80">{company.gstin}</dd>
              </div>
            </dl>
          </aside>
        </Reveal>
      </section>

      <section id="service" aria-labelledby="service-title" className="scroll-mt-24 bg-mist">
        <Reveal className={`container-x grid gap-12 lg:grid-cols-[760fr_504fr] lg:gap-24 ${sectionY}`}>
          <div className="flex flex-col gap-6">
            <Eyebrow data-reveal>Service support</Eyebrow>
            <h2 id="service-title" data-reveal className="-mt-4 font-display text-[clamp(1.875rem,1.2rem+2vw,2.5rem)] leading-[1.3]">
              Request a service visit
            </h2>
            <p data-reveal className="-mt-2 mb-2 font-sans text-base leading-6 font-light md:text-lg">
              Already have a Dubhe system? Tell us where it is and what needs attention, and our service team will call to confirm a visit.
            </p>
            <div data-reveal>
              <ServiceRequestForm />
            </div>
          </div>

          <aside data-reveal aria-label="Book a slot" className="flex h-fit flex-col gap-6 bg-white p-8 sm:p-10">
            <span className="flex size-12 items-center justify-center rounded-full bg-brand/10 text-brand">
              <svg aria-hidden width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
              </svg>
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="font-display text-[28px] leading-9 font-normal">Prefer to pick a time?</h3>
              <p className="font-sans text-base leading-6 font-light text-black/75">
                Book a service visit or a call-back directly on our calendar. You&apos;ll get a confirmation by email.
              </p>
            </div>
            <Button variant="dark" href={calLink} target="_blank" rel="noopener noreferrer" className="w-fit">
              Book on our calendar
            </Button>
            <span aria-hidden className="h-px bg-black/10" />
            <div className="flex flex-col gap-1">
              <p className="font-sans text-xs leading-4 font-semibold tracking-[1.5px] text-brand uppercase">Customer care</p>
              <a href={contact.phoneHref} className="font-display text-[22px] leading-[30px] hover:text-brand">
                {contact.phoneDisplay}
              </a>
              <p className="font-sans text-sm leading-5 text-black/55">{company.hours}</p>
            </div>
          </aside>
        </Reveal>
      </section>

      <MapEmbed query={company.address.mapQuery} />
    </>
  );
}
