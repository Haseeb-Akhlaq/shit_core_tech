"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function AuditForm() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <>
      <form
        className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          if (email) setSent(true);
        }}
      >
        <Input
          type="email"
          required
          placeholder="jane@finance.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-11 bg-card"
        />
        <Button type="submit" className="h-11 rounded-md px-6">
          {sent ? "Sent" : "Submit"}
        </Button>
      </form>
      <p className="mt-4 text-sm text-muted-foreground">
        {sent
          ? "Thanks — your implementation plan is on its way."
          : "Enter your email to get a free HubSpot implementation plan"}
      </p>
    </>
  );
}
