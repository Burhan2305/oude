"use client";

import { useState } from "react";
import { Btn, BtnLink, Field } from "@/components/ui";
import { cities } from "@/content/site";
import { cart, useStore, type Profile } from "@/lib/cart";
import { useClient } from "@/lib/motion";
import { emailOk, phoneOk, pkr } from "@/lib/utils";

const blank: Profile = { name: "", email: "", phone: "", address: "", city: "", postal: "" };

function ProfileForm({ saved }: { saved: Profile | null }) {
  const [v, setV] = useState<Profile>(saved ?? blank);
  const [errors, setErrors] = useState<Partial<Profile>>({});
  const [note, setNote] = useState("");
  const input = (k: keyof Profile) => ({ id: `ac-${k}`, name: k, value: v[k], onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => { setV({ ...v, [k]: e.target.value }); setErrors({ ...errors, [k]: undefined }); setNote(""); }, "aria-invalid": Boolean(errors[k]), "aria-describedby": errors[k] ? `ac-${k}-err` : undefined, className: "field" });
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const found: Partial<Profile> = {};
    if (v.name.trim().length < 3) found.name = "Enter your full name.";
    if (!emailOk(v.email)) found.email = "Enter a valid email address.";
    if (v.phone && !phoneOk(v.phone)) found.phone = "Enter a Pakistani mobile number.";
    if (v.postal && !/^\d{5}$/.test(v.postal)) found.postal = "Enter 5 digits.";
    setErrors(found);
    if (Object.keys(found).length) return setNote("");
    cart.saveProfile(v);
    setNote("Saved in this browser. Checkout will be prefilled.");
  }
  return (
    <form noValidate onSubmit={submit} className="grid gap-6 sm:grid-cols-2">
      <Field id="ac-name" label="Full name" error={errors.name} className="sm:col-span-2"><input {...input("name")} autoComplete="name" /></Field>
      <Field id="ac-email" label="Email" error={errors.email}><input {...input("email")} type="email" autoComplete="email" /></Field>
      <Field id="ac-phone" label="Mobile (optional)" error={errors.phone}><input {...input("phone")} type="tel" autoComplete="tel" /></Field>
      <Field id="ac-address" label="Address (optional)" className="sm:col-span-2"><input {...input("address")} autoComplete="street-address" /></Field>
      <Field id="ac-city" label="City (optional)"><select {...input("city")}><option value="">Choose a city</option>{cities.map((c) => <option key={c}>{c}</option>)}</select></Field>
      <Field id="ac-postal" label="Postal code (optional)" error={errors.postal}><input {...input("postal")} inputMode="numeric" autoComplete="postal-code" /></Field>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <Btn type="submit">Save details</Btn>
        {saved && <Btn variant="line" onClick={() => { cart.saveProfile(null); setV(blank); setNote("Details removed from this browser."); }}>Remove</Btn>}
        <p role="status" className="text-sm">{note}</p>
      </div>
    </form>
  );
}

export function Account() {
  const { profile, enquiries } = useStore();
  const ready = useClient();
  return (
    <section className="wrap py-14 lg:py-20">
      <h1 data-hero data-split className="display text-[clamp(3rem,1.5rem+5vw,6.5rem)]">Your <em>account.</em></h1>
      <p className="mt-5 max-w-xl border-l-2 border-amber bg-parchment p-4 text-sm">A demonstration account without a password or server. Details are kept only in this browser; use sample information.</p>
      {!ready ? <p role="status" className="caps mt-12 animate-pulse">Loading…</p> : (
        <div className="mt-12 grid gap-14 lg:grid-cols-2">
          <div className="min-w-0"><h2 className="display mb-6 text-3xl">Delivery details</h2><ProfileForm saved={profile} /></div>
          <div className="min-w-0">
            <h2 className="display mb-6 text-3xl">Demo history</h2>
            {!enquiries.length ? (
              <div className="border border-dashed border-ink/25 p-10 text-center"><p className="text-umber">No demo checkouts yet.</p><BtnLink href="/shop" variant="line" className="mt-5">Explore collection</BtnLink></div>
            ) : (
              <>
                <ul className="border-t border-ink/15">{enquiries.map((q) => <li key={q.ref} className="border-b border-ink/15 py-4"><p className="caps num">{q.ref} · {q.method}</p><p className="mt-1 text-sm text-umber">{new Date(q.at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} · preview only, not an order</p><ul className="mt-2 text-sm">{q.items.map((i) => <li key={i}>{i}</li>)}</ul><p className="display num mt-2 text-xl">{pkr(q.total)}</p></li>)}</ul>
                <Btn variant="line" className="mt-5" onClick={() => cart.clearEnquiries()}>Clear history</Btn>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
