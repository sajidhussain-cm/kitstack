"use client";

import { useState } from "react";

export default function NewsletterBox() {
  const [done, setDone] = useState(false);
  return (
    <div className="rail-box news-box" id="newsletter">
      <h4>The Sunday Toolkit</h4>
      <p>
        One email a week: the 3 best AI tools we compared, what they cost, and whether they&apos;re
        worth it. New comparisons and rankings every week.
      </p>
      {done ? (
        <p className="news-done">You&apos;re in — see you on Sunday morning.</p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
        >
          <input type="email" required placeholder="you@studio.com" aria-label="Email address" />
          <button type="submit">Join free →</button>
        </form>
      )}
    </div>
  );
}
