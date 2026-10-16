"use client";

import { useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [state, handleSubmit] = useForm<{
    name: string;
    phone: string;
    email: string;
    serviceArea: string;
    squareFootage: string;
    cleaningFrequency: string;
    walkthroughInterest: string;
    message: string;
  }>("mbgdqaay");
  const [facilitySize, setFacilitySize] = useState("");
  const needsWalkthroughOption = Number(facilitySize) > 5000;

  if (state.succeeded) {
    return (
      <div
        role="status"
        className="flex flex-col items-center justify-center gap-3 rounded-3xl bg-white p-10 text-center shadow-sm shadow-navy/5 ring-1 ring-navy/5"
      >
        <CheckCircle2 className="h-10 w-10 text-leaf" aria-hidden="true" />
        <p className="font-sans text-xl font-bold tracking-tight text-navy">Thank you!</p>
        <p className="text-sm text-gray-dark">
          Your request has been sent successfully. We&apos;ll get back to you shortly.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-2 text-sm font-semibold text-blue hover:text-navy"
        >
          Request a New Quote
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-3xl bg-white p-8 shadow-sm shadow-navy/5 ring-1 ring-navy/5"
    >
      <input type="hidden" name="_subject" value="New free quote request" />
      <ValidationError
        errors={state.errors}
        className="text-sm font-medium text-red-700"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-navy">
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className="w-full rounded-xl border border-navy/10 bg-bg-light px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-blue focus:ring-2 focus:ring-blue/20"
          />
          <ValidationError
            field="name"
            errors={state.errors}
            className="mt-1.5 text-sm text-red-700"
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-navy">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            className="w-full rounded-xl border border-navy/10 bg-bg-light px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-blue focus:ring-2 focus:ring-blue/20"
          />
          <ValidationError
            field="phone"
            errors={state.errors}
            className="mt-1.5 text-sm text-red-700"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-navy">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="w-full rounded-xl border border-navy/10 bg-bg-light px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-blue focus:ring-2 focus:ring-blue/20"
        />
        <ValidationError
          field="email"
          errors={state.errors}
          className="mt-1.5 text-sm text-red-700"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="serviceArea" className="mb-1.5 block text-sm font-semibold text-navy">
            Where is the home or building located?
          </label>
          <input
            id="serviceArea"
            name="serviceArea"
            type="text"
            required
            autoComplete="address-level2"
            placeholder="City, neighborhood, or ZIP code"
            className="w-full rounded-xl border border-navy/10 bg-bg-light px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-blue focus:ring-2 focus:ring-blue/20"
          />
          <ValidationError
            field="serviceArea"
            errors={state.errors}
            className="mt-1.5 text-sm text-red-700"
          />
        </div>
        <div>
          <label htmlFor="squareFootage" className="mb-1.5 block text-sm font-semibold text-navy">
            Estimated size (square feet)
          </label>
          <input
            id="squareFootage"
            name="squareFootage"
            type="number"
            min="0"
            step="1"
            inputMode="numeric"
            value={facilitySize}
            onChange={(event) => setFacilitySize(event.currentTarget.value)}
            placeholder="e.g. 2,500"
            aria-describedby="squareFootageHint"
            className="w-full rounded-xl border border-navy/10 bg-bg-light px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-blue focus:ring-2 focus:ring-blue/20"
          />
          <p id="squareFootageHint" className="mt-1.5 text-xs text-gray-dark">
            An estimate is fine if you&apos;re not sure.
          </p>
          <ValidationError
            field="squareFootage"
            errors={state.errors}
            className="mt-1.5 text-sm text-red-700"
          />
        </div>
      </div>

      <div>
        <label htmlFor="cleaningFrequency" className="mb-1.5 block text-sm font-semibold text-navy">
          How often do you need cleaning?
        </label>
        <select
          id="cleaningFrequency"
          name="cleaningFrequency"
          required
          defaultValue=""
          className="w-full rounded-xl border border-navy/10 bg-bg-light px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-blue focus:ring-2 focus:ring-blue/20"
        >
          <option value="" disabled>Select a frequency</option>
          <option value="One-time">One-time</option>
          <option value="Daily">Daily</option>
          <option value="Weekly">Weekly</option>
          <option value="Biweekly">Every two weeks</option>
          <option value="Monthly">Monthly</option>
          <option value="Other or not sure">Other or not sure</option>
        </select>
        <ValidationError
          field="cleaningFrequency"
          errors={state.errors}
          className="mt-1.5 text-sm text-red-700"
        />
      </div>

      {needsWalkthroughOption && (
        <fieldset className="rounded-2xl bg-bg-light p-5 ring-1 ring-navy/5">
          <legend className="px-1 text-sm font-semibold text-navy">
            Would you be interested in an in-person walkthrough?
          </legend>
          <p className="mb-4 text-sm text-gray-dark">
            A walkthrough can help us provide a more accurate quote for buildings over
            5,000 sq. ft.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <label className="flex items-center gap-2 text-sm text-navy">
              <input
                type="radio"
                name="walkthroughInterest"
                value="Yes"
                required
                className="h-4 w-4 accent-blue"
              />
              Yes, please
            </label>
            <label className="flex items-center gap-2 text-sm text-navy">
              <input
                type="radio"
                name="walkthroughInterest"
                value="No"
                required
                className="h-4 w-4 accent-blue"
              />
              Not at this time
            </label>
          </div>
          <ValidationError
            field="walkthroughInterest"
            errors={state.errors}
            className="mt-2 text-sm text-red-700"
          />
        </fieldset>
      )}

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-navy">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Tell us about your space and what you'd like cleaned..."
          className="w-full resize-none rounded-xl border border-navy/10 bg-bg-light px-4 py-3 text-sm text-navy outline-none transition-colors focus:border-blue focus:ring-2 focus:ring-blue/20"
        />
        <ValidationError
          field="message"
          errors={state.errors}
          className="mt-1.5 text-sm text-red-700"
        />
      </div>

      <button
        type="submit"
        disabled={state.submitting}
        className="w-full rounded-full bg-blue px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue/20 transition-all hover:-translate-y-0.5 hover:bg-navy sm:w-auto"
      >
        {state.submitting ? "Sending..." : "Request a Free Quote"}
      </button>
    </form>
  );
}
