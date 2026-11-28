"use client";

import { useState } from "react";

// UI only — no email provider is wired up yet. Hook the submit handler to your
// newsletter service (Mailchimp, HubSpot forms, etc.) when it's chosen.
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <form
      className="mt-4 flex rounded-md border border-background/15 p-1"
      onSubmit={(e) => {
        e.preventDefault();
        if (email) setSent(true);
      }}
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="min-w-0 flex-1 bg-transparent px-3 text-sm text-background placeholder:text-background/45 focus:outline-none"
      />
      <button
        type="submit"
        className="rounded-sm bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
      >
        {sent ? "Subscribed" : "Subscribe"}
      </button>
    </form>
  );
}
