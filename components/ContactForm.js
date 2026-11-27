"use client";

import { useState } from "react";

export default function ContactForm() {
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <p className="form-done">
        Thanks — your message is with the desk. We reply to most messages within two working days.
      </p>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <label htmlFor="name">Your name</label>
      <input id="name" name="name" type="text" required placeholder="Jane Creator" />
      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" required placeholder="you@studio.com" />
      <label htmlFor="subject">Subject</label>
      <input id="subject" name="subject" type="text" required placeholder="Correction: caption tool pricing" />
      <label htmlFor="message">Message</label>
      <textarea id="message" name="message" required placeholder="Tell us what you found…" />
      <div style={{ marginTop: 20 }}>
        <button className="btn btn-gold" type="submit">
          Send message →
        </button>
      </div>
    </form>
  );
}
