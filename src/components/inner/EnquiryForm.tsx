"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import clsx from "clsx";
import { Consent, Field, FlipCard, Select, SubmitButton, SuccessCard, input } from "@/components/forms/parts";

const enquiryTypes = ["Domestic water — residential", "Domestic water — commercial", "Wastewater / effluent treatment", "General enquiry"];

/**
 * Enquiry form (design build). There is no form backend yet: a valid
 * submission flips the card to the success message. Wire `onSubmit` to the
 * Laravel endpoint when the back end is ready.
 */
export function EnquiryForm() {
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
        <form ref={formRef} onSubmit={onSubmit} className="flex flex-col gap-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Name" id={`${id}-name`}>
              <input id={`${id}-name`} name="name" required autoComplete="name" placeholder="Your full name" className={clsx(input, "h-14")} />
            </Field>
            <Field label="Company" id={`${id}-company`} optional>
              <input id={`${id}-company`} name="company" autoComplete="organization" placeholder="Organisation or property name" className={clsx(input, "h-14")} />
            </Field>
            <Field label="Email" id={`${id}-email`}>
              <input id={`${id}-email`} name="email" type="email" required autoComplete="email" placeholder="name@company.com" className={clsx(input, "h-14")} />
            </Field>
            <Field label="Phone" id={`${id}-phone`}>
              <input id={`${id}-phone`} name="phone" type="tel" required autoComplete="tel" placeholder="+91" className={clsx(input, "h-14")} />
            </Field>
          </div>

          <Field label="Enquiry type" id={`${id}-type`}>
            <Select id={`${id}-type`} name="type" placeholder="Select an enquiry type" options={enquiryTypes} />
          </Field>

          <Field label="Message" id={`${id}-message`}>
            <textarea
              id={`${id}-message`}
              name="message"
              required
              rows={5}
              placeholder="Tell us about the site, daily water use and what you're trying to solve."
              className={clsx(input, "min-h-40 resize-y py-4")}
            />
          </Field>

          <Consent id={`${id}-consent`} />

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <SubmitButton>Send enquiry</SubmitButton>
            <p className="font-sans text-sm leading-5 text-black/55">We reply within one business day.</p>
          </div>
        </form>
      }
      back={
        <SuccessCard
          title={`Thanks, ${name ?? "there"}. Your enquiry is in.`}
          body="The right specialist will get back to you within one business day. For anything urgent, call or WhatsApp us."
        >
          <button
            type="button"
            onClick={reset}
            className="rounded-3xl border border-white/60 px-5 py-3 font-sans text-base leading-6 font-bold text-white transition-colors hover:border-white hover:bg-white hover:text-ink"
          >
            Send another enquiry
          </button>
        </SuccessCard>
      }
    />
  );
}
