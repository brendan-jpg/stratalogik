"use client";

import { useState, useTransition } from "react";
import { submitLead } from "../actions";

export function LeadForm() {
  const [success, setSuccess] = useState(false);
  const [isPending, startTransition] = useTransition();

  function onSubmit(formData: FormData) {
    startTransition(async () => {
      const res = await submitLead(formData);
      if (res?.ok) setSuccess(true);
    });
  }

  if (success) {
    return (
      <div className="card card-strong center">
        <h3 className="h2">Got it.</h3>
        <p className="muted">
          Your message was sent successfully. Iâ€™ll be in touch shortly.
        </p>
      </div>
    );
  }

  return (
    <form action={onSubmit}>
      <div className="grid-2">
        <div>
          <div className="small">Name</div>
          <input className="input" name="name" required />
        </div>

        <div>
          <div className="small">Email</div>
          <input className="input" type="email" name="email" required />
        </div>
      </div>

      <div style={{ marginTop: 14 }}>
        <div className="small">Whatâ€™s the pain?</div>
        <textarea className="input" name="message" required />
      </div>

      <div style={{ marginTop: 16 }}>
        <button className="btn" type="submit" disabled={isPending}>
          {isPending ? "Sendingâ€¦" : "Send"}
        </button>
      </div>
    </form>
  );
}