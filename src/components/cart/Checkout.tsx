"use client";

import { Check, Copy, MessageCircle } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Totals } from "@/components/cart/Lines";
import { Btn, BtnLink, btn, Field } from "@/components/ui";
import { Photo } from "@/components/ui/Photo";
import { getProduct, priceOf } from "@/content/products";
import { cities, site, waLink } from "@/content/site";
import { cart, totals, useStore, type Line, type Profile } from "@/lib/cart";
import { useClient } from "@/lib/motion";
import { cn, emailOk, phoneOk, pkr } from "@/lib/utils";

type Method = "Cash on delivery" | "WhatsApp enquiry";
type Values = Profile & { cityOther: string; notes: string };
type Errors = Partial<Record<keyof Values, string>>;
type Done = { ref: string; method: Method; message: string; total: number; name: string };

const blank: Values = { name: "", email: "", phone: "", address: "", city: "", postal: "", cityOther: "", notes: "" };

function check(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 3) e.name = "Enter your full name.";
  if (!phoneOk(v.phone)) e.phone = "Enter a Pakistani mobile number, for example 0300 1234567.";
  if (!emailOk(v.email)) e.email = "Enter a valid email address.";
  if (v.address.trim().length < 10) e.address = "Enter a delivery address (at least 10 characters).";
  if (!v.city) e.city = "Choose a city.";
  if (v.city === "Other" && v.cityOther.trim().length < 2) e.cityOther = "Enter your city.";
  if (!/^\d{5}$/.test(v.postal.trim())) e.postal = "Enter a 5-digit postal code.";
  return e;
}

function compose(ref: string, v: Values, method: Method, lines: Line[]) {
  const t = totals(lines);
  return [
    `Hello OUDÉ, I would like to enquire about this order (demo reference ${ref}):`,
    ...lines.map((l) => { const p = getProduct(l.slug)!; return `• ${p.name} ${l.ml} ml × ${l.qty} — ${pkr(priceOf(p, l.ml)! * l.qty)}`; }),
    `Subtotal: ${pkr(t.subtotal)}`,
    `Delivery: ${t.shipping ? pkr(t.shipping) : "Complimentary"}`,
    `Total: ${pkr(t.total)}`,
    `Preference: ${method}`,
    `Name: ${v.name.trim()}`,
    `Phone: ${v.phone.trim()}`,
    `Email: ${v.email.trim()}`,
    `Address: ${v.address.trim()}, ${v.city === "Other" ? v.cityOther.trim() : v.city} ${v.postal.trim()}`,
    ...(v.notes.trim() ? [`Notes: ${v.notes.trim()}`] : []),
  ].join("\n");
}

function Confirmation({ done }: { done: Done }) {
  const [copied, setCopied] = useState(false);
  const head = useRef<HTMLHeadingElement>(null);
  useEffect(() => { window.scrollTo(0, 0); head.current?.focus({ preventScroll: true }); }, []);
  const wa = done.method === "WhatsApp enquiry";
  return (
    <section className="wrap max-w-3xl py-16 lg:py-24">
      <p className="caps text-bronze">Demonstration complete · {done.ref}</p>
      <h1 ref={head} tabIndex={-1} className="display mt-4 text-[clamp(2.5rem,1.5rem+4vw,5rem)] outline-none">{wa ? "Your message is ready." : "Your demo order is previewed."}</h1>
      <p role="status" className="mt-6 border-l-2 border-amber bg-parchment p-5">Thank you, {done.name}. <strong>No real order has been created, nothing has been sent and no payment is due.</strong> {wa ? (site.whatsapp ? "The message goes only if you open WhatsApp and press send." : `The WhatsApp number shown, ${site.whatsappShown}, is fictional until configured. Opening WhatsApp lets you choose a chat yourself.`) : "In a live store, a cash on delivery request would now be confirmed by phone."}</p>
      <p className="display num mt-8 text-3xl">Total {pkr(done.total)}</p>
      <h2 className="caps mt-8">{wa ? "Prefilled message" : "Order summary"}</h2>
      <pre className="mt-3 overflow-x-auto border border-ink/15 p-5 font-sans text-sm break-words whitespace-pre-wrap">{done.message}</pre>
      <div className="mt-6 flex flex-wrap gap-3">
        {wa && <a href={waLink(done.message)} target="_blank" rel="noopener noreferrer" className={btn("solid")}><MessageCircle className="size-4" aria-hidden="true" />Open WhatsApp</a>}
        <Btn variant="line" onClick={() => navigator.clipboard?.writeText(done.message).then(() => setCopied(true), () => setCopied(false))}>{copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}{copied ? "Copied" : "Copy message"}</Btn>
        <BtnLink href="/shop" variant="line">Back to the shop</BtnLink>
      </div>
    </section>
  );
}

function Form({ lines, profile }: { lines: Line[]; profile: Profile | null }) {
  const [v, setV] = useState<Values>(() => {
    if (!profile) return blank;
    const known = cities.includes(profile.city);
    return { ...blank, ...profile, city: known || !profile.city ? profile.city : "Other", cityOther: known ? "" : profile.city };
  });
  const [method, setMethod] = useState<Method>("Cash on delivery");
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState<Done | null>(null);

  if (done) return <Confirmation done={done} />;
  if (!lines.length) {
    return (
      <section className="wrap py-24 text-center">
        <h1 className="display text-5xl">Your bag is empty.</h1>
        <p className="mt-4 text-umber">Add a fragrance before checking out.</p>
        <BtnLink href="/shop" className="mt-8">Explore collection</BtnLink>
      </section>
    );
  }

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const next = { ...v, [k]: e.target.value };
    setV(next);
    if (errors[k]) setErrors({ ...errors, [k]: check(next)[k] });
  };
  const input = (k: keyof Values) => ({ id: `co-${k}`, name: k, value: v[k], onChange: set(k), "aria-invalid": Boolean(errors[k]), "aria-describedby": errors[k] ? `co-${k}-err` : undefined, className: "field" });

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = check(v);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    const ref = `DEMO-${Date.now().toString(36).slice(-6).toUpperCase()}`;
    const t = totals(lines);
    setDone({ ref, method, message: compose(ref, v, method, lines), total: t.total, name: v.name.trim().split(" ")[0] });
    cart.saveEnquiry({ ref, at: new Date().toISOString(), method, total: t.total, items: lines.map((l) => `${getProduct(l.slug)!.name} ${l.ml} ml × ${l.qty}`) });
    cart.clear();
  }

  const count = Object.values(errors).filter(Boolean).length;
  return (
    <section className="wrap py-12 lg:py-16">
      <h1 data-hero data-split className="display text-[clamp(3rem,1.5rem+4.5vw,6rem)]">Checkout.</h1>
      <p className="mt-5 border-l-2 border-amber bg-parchment p-4 text-sm"><strong>Demonstration checkout.</strong> No payment is processed and no order is created or delivered. Your details stay in this browser.</p>
      <div className="mt-10 grid gap-12 lg:grid-cols-12">
        <form noValidate onSubmit={submit} className="min-w-0 lg:col-span-7">
          {count > 0 && <p role="alert" className="mb-6 border border-alert p-4 text-sm text-alert">Please correct {count} {count === 1 ? "field" : "fields"}.</p>}
          <fieldset className="grid gap-6 sm:grid-cols-2">
            <legend className="display mb-5 text-3xl">Your details</legend>
            <Field id="co-name" label="Full name" error={errors.name} className="sm:col-span-2"><input {...input("name")} autoComplete="name" /></Field>
            <Field id="co-phone" label="Mobile number" error={errors.phone}><input {...input("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="0300 1234567" /></Field>
            <Field id="co-email" label="Email" error={errors.email}><input {...input("email")} type="email" autoComplete="email" /></Field>
            <Field id="co-address" label="Address" error={errors.address} className="sm:col-span-2"><input {...input("address")} autoComplete="street-address" /></Field>
            <Field id="co-city" label="City" error={errors.city}><select {...input("city")}><option value="">Choose a city</option>{cities.map((c) => <option key={c}>{c}</option>)}</select></Field>
            <Field id="co-postal" label="Postal code" error={errors.postal}><input {...input("postal")} inputMode="numeric" autoComplete="postal-code" placeholder="54000" /></Field>
            {v.city === "Other" && <Field id="co-cityOther" label="Your city" error={errors.cityOther} className="sm:col-span-2"><input {...input("cityOther")} /></Field>}
            <Field id="co-notes" label="Order notes (optional)" className="sm:col-span-2"><textarea {...input("notes")} rows={3} maxLength={300} /></Field>
          </fieldset>
          <fieldset className="mt-10 grid gap-3 sm:grid-cols-2">
            <legend className="display mb-5 text-3xl">How to continue</legend>
            {([["Cash on delivery", "Preview a pay-at-the-door request."], ["WhatsApp enquiry", `Prepare a message. Demo number: ${site.whatsappShown}.`]] as const).map(([m, d]) => (
              <label key={m} className={cn("flex min-w-0 cursor-pointer gap-3 border p-5", method === m ? "border-obsidian bg-parchment" : "border-ink/20")}>
                <input type="radio" name="method" checked={method === m} onChange={() => setMethod(m)} className="mt-1 size-4 shrink-0 accent-[#0c0a09]" />
                <span><span className="caps block">{m}</span><span className="mt-1.5 block text-sm text-umber">{d}</span></span>
              </label>
            ))}
          </fieldset>
          <Btn type="submit" className="mt-8 w-full sm:w-auto">{method === "WhatsApp enquiry" ? "Prepare WhatsApp message" : "Complete demo order"}</Btn>
        </form>
        <aside aria-label="Order summary" className="h-fit min-w-0 bg-parchment p-6 sm:p-8 lg:col-span-5 lg:sticky lg:top-28">
          <h2 className="display mb-4 text-3xl">Your selection</h2>
          <ul className="mb-6 divide-y divide-ink/12 border-y border-ink/12">
            {lines.map((l) => { const p = getProduct(l.slug)!; return (
              <li key={`${l.slug}-${l.ml}`} className="flex gap-4 py-4"><div className="h-20 w-16 shrink-0 overflow-hidden"><Photo img={p.images[0]} sizes="4rem" alt="" /></div><div className="min-w-0 flex-1"><p className="display text-lg">{p.name}</p><p className="text-sm text-umber">{l.ml} ml × {l.qty}</p></div><p className="num text-sm">{pkr(priceOf(p, l.ml)! * l.qty)}</p></li>
            ); })}
          </ul>
          <Totals lines={lines} />
          <p className="mt-5 text-xs text-umber">Illustrative delivery: 2 to 5 working days across Pakistan. <Link href="/cart" className="underline">Edit bag</Link></p>
        </aside>
      </div>
    </section>
  );
}

export function Checkout() {
  const { lines, profile } = useStore();
  const ready = useClient();
  if (!ready) return <p role="status" className="wrap caps animate-pulse py-32">Preparing checkout…</p>;
  return <Form lines={lines} profile={profile} />;
}
