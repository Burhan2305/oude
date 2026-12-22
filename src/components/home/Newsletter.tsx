"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { emailOk } from "@/lib/utils";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");
  return (
    <section aria-labelledby="news-title" className="border-t border-ink/12 bg-parchment py-24 lg:py-32">
      <div className="wrap grid gap-10 lg:grid-cols-2 lg:items-end">
        <div><p data-reveal className="caps text-bronze">The private list</p><h2 id="news-title" data-split className="display mt-4 text-[clamp(2.5rem,1.2rem+4vw,5rem)]">Letters, <em>scented.</em></h2></div>
        <div data-reveal>
          <p className="max-w-md text-umber">New compositions, note stories and early access, in a demonstration of how a house list would work.</p>
          {state === "done" ? (
            <p role="status" className="mt-8 border border-ink/25 p-5">Thank you. This is a demo: your address looks valid, but nothing was sent or saved and no emails will arrive.</p>
          ) : (
            <form noValidate onSubmit={(e) => { e.preventDefault(); setState(emailOk(email) ? "done" : "error"); }} className="mt-8">
              <label htmlFor="news" className="caps">Email address</label>
              <div className="flex items-end gap-3">
                <input id="news" type="email" autoComplete="email" value={email} onChange={(e) => { setEmail(e.target.value); setState("idle"); }} aria-invalid={state === "error"} aria-describedby={state === "error" ? "news-err" : undefined} placeholder="you@example.com" className="field !border-ink/40" />
                <button type="submit" className="caps flex min-h-12 shrink-0 items-center gap-2 bg-obsidian px-6 text-ivory">Subscribe<ArrowRight className="size-4" aria-hidden="true" /></button>
              </div>
              {state === "error" && <p id="news-err" className="mt-2 text-sm text-alert">Enter a valid email address.</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
