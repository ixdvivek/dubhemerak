"use client";

import { useId, type FormEvent } from "react";
import { EnquiryFields, Field, Select } from "@/components/forms/parts";
import { ENQUIRY_SENT_EVENT } from "@/components/forms/EnquiryModal";

const enquiryTypes = ["Domestic water — residential", "Domestic water — commercial", "Wastewater / effluent treatment", "General enquiry"];

/**
 * Contact-page enquiry form (design build). There is no form backend yet: a
 * valid submission clears the form and pops up the shared success card.
 * Wire `onSubmit` to the API when the back end is ready.
 */
export function EnquiryForm() {
  const id = useId();

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    e.currentTarget.reset();
    window.dispatchEvent(new CustomEvent(ENQUIRY_SENT_EVENT));
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
      <EnquiryFields
        id={id}
        before={
          <Field label="Enquiry type" id={`${id}-type`}>
            <Select id={`${id}-type`} name="type" placeholder="Select an enquiry type" options={enquiryTypes} />
          </Field>
        }
      />
    </form>
  );
}
