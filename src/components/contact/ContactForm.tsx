"use client";

import { useState } from "react";
import { Btn, Field } from "@/components/ui";
import { emailOk } from "@/lib/utils";

const blank = { name: "", email: "", topic: "", message: "" };
type Values = typeof blank;

export function ContactForm() {
  const [v, setV] = useState<Values>(blank);
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [done, setDone] = useState(false);
  const input = (k: keyof Values) => ({ id: `ct-${k}`, name: k, value: v[k], onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => { setV({ ...v, [k]: e.target.value }); setErrors({ ...errors, [k]: undefined }); }, "aria-invalid": Boolean(errors[k]), "aria-describedby": errors[k] ? `ct-${k}-err` : undefined, className: "field" });
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found: Partial<Values> = {};
    if (v.name.trim().length < 3) found.name = "Enter your full name.";
    if (!emailOk(v.email)) found.email = "Enter a valid email address.";
    if (!v.topic) found.topic = "Choose a topic.";
    if (v.message.trim().length < 10) found.message = "Write at least 10 characters.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
    setDone(true);
  }
  if (done) {
    return (
      <div role="status" className="border border-ink/20 p-8"><h2 className="display text-3xl">Thank you, {v.name.trim().split(" ")[0]}.</h2><p className="mt-3 text-umber">This is a demonstration form. Your message passed validation but was not sent or stored, and nobody will reply.</p><Btn variant="line" className="mt-6" onClick={() => { setV(blank); setDone(false); }}>Write another</Btn></div>
    );
  }
  return (
    <form noValidate onSubmit={submit} className="grid gap-6 sm:grid-cols-2">
      <Field id="ct-name" label="Full name" error={errors.name}><input {...input("name")} autoComplete="name" /></Field>
      <Field id="ct-email" label="Email" error={errors.email}><input {...input("email")} type="email" autoComplete="email" /></Field>
      <Field id="ct-topic" label="Topic" error={errors.topic} className="sm:col-span-2"><select {...input("topic")}><option value="">Choose a topic</option>{["A fragrance question", "Shipping", "Returns", "Gifting", "Something else"].map((t) => <option key={t}>{t}</option>)}</select></Field>
      <Field id="ct-message" label="Message" error={errors.message} className="sm:col-span-2"><textarea {...input("message")} rows={5} maxLength={600} /></Field>
      <div className="sm:col-span-2"><Btn type="submit">Send (demo)</Btn><p className="mt-3 text-xs text-umber">Nothing is sent from this demonstration form.</p></div>
    </form>
  );
}
