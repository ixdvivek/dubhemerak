"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import clsx from "clsx";
import { calLink } from "@/lib/content";
import { products } from "@/lib/products";
import { Consent, Field, FlipCard, Select, SubmitButton, SuccessCard, input } from "@/components/forms/parts";

const productOptions = [...products.map((p) => (p.family === "drinking" ? `Dubhe Richus ${p.name}` : p.name)), "Not sure / other"];

/**
 * Service request (design build): name, phone, location, product and an
 * optional note. A valid submission flips to the success card, which offers
 * the Cal.com booking link to pick a visit slot.
 */
export function ServiceRequestForm() {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [name, setName] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setName(String(data.get("name") ?? "").trim().split(" ")[0] || "there");
  }

  function reset() {
    formRef.current?.reset();
    setName(null);
  }

  return (
    <FlipCard
      flipped={name !== null}
      front={
        <form ref={formRef} onSubmit={onSubmit} className="flex flex-col gap-6 rounded-2xl bg-white p-6 sm:p-10">
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Name" id={`${id}-name`}>
              <input id={`${id}-name`} name="name" required autoComplete="name" placeholder="Your full name" className={clsx(input, "h-14")} />
            </Field>
            <Field label="Phone" id={`${id}-phone`}>
              <input id={`${id}-phone`} name="phone" type="tel" required autoComplete="tel" placeholder="+91" className={clsx(input, "h-14")} />
            </Field>
            <Field label="Location" id={`${id}-location`}>
              <input id={`${id}-location`} name="location" required autoComplete="address-level2" placeholder="Town or city, with PIN" className={clsx(input, "h-14")} />
            </Field>
            <Field label="Product" id={`${id}-product`}>
              <Select id={`${id}-product`} name="product" placeholder="Select your system" options={productOptions} />
            </Field>
          </div>
          <Field label="What needs attention?" id={`${id}-note`} optional>
            <textarea id={`${id}-note`} name="note" rows={3} placeholder="Backwash help, reduced flow, annual service…" className={clsx(input, "min-h-28 resize-y py-4")} />
          </Field>
          <Consent id={`${id}-consent`} />
          <div>
            <SubmitButton>Request service</SubmitButton>
          </div>
        </form>
      }
      back={
        <SuccessCard
          title={`Got it, ${name ?? "there"}.`}
          body="Our service team will call you to confirm a visit. Want to lock in a time now? Pick a slot on our calendar."
        >
          <a
            href={calLink}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-3xl bg-white px-5 py-3 font-sans text-base leading-6 font-bold text-ink transition-colors hover:bg-mist"
          >
            Pick a visit slot
          </a>
          <button
            type="button"
            onClick={reset}
            className="rounded-3xl border border-white/60 px-5 py-3 font-sans text-base leading-6 font-bold text-white transition-colors hover:border-white hover:bg-white hover:text-ink"
          >
            New request
          </button>
        </SuccessCard>
      }
    />
  );
}
