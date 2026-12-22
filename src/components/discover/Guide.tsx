"use client";

import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useRef, useState } from "react";
import { Tile } from "@/components/shop/Tile";
import { Btn, BtnLink } from "@/components/ui";
import { families, intensities, noteNames, occasions, type NoteName } from "@/content/products";
import { recommend, type Answers } from "@/lib/discovery";
import { cn } from "@/lib/utils";

const familyHint: Record<string, string> = { Woody: "Cedar, sandalwood, oud", Floral: "Rose, jasmine, iris", Oriental: "Amber, saffron, resins", Fresh: "Citrus, greens, rain", Gourmand: "Vanilla, tonka, honey" };
const intensityHint: Record<string, string> = { Soft: "Close to the skin", Moderate: "Noticed in conversation", Intense: "Remembered in the room" };

type Option = { value: string; label: string; hint?: string };
const steps: { key: keyof Answers; title: string; help: string; max: number; options: Option[] }[] = [
  { key: "wearing", title: "Who will wear it?", help: "Unisex compositions are always considered.", max: 1, options: [{ value: "women", label: "For her" }, { value: "men", label: "For him" }, { value: "any", label: "Show everything" }] },
  { key: "families", title: "Which scent families pull you in?", help: "Choose up to two.", max: 2, options: families.map((f) => ({ value: f, label: f, hint: familyHint[f] })) },
  { key: "notes", title: "Any materials you already love?", help: "Choose up to three, or skip.", max: 3, options: noteNames.map((n) => ({ value: n, label: n })) },
  { key: "occasion", title: "When will you wear it most?", help: "Choose one.", max: 1, options: occasions.map((o) => ({ value: o, label: o })) },
  { key: "intensity", title: "How present should it be?", help: "Choose one.", max: 1, options: intensities.map((i) => ({ value: i, label: i, hint: intensityHint[i] })) },
];
const start: Answers = { wearing: "" as Answers["wearing"], families: [], notes: [] as NoteName[], occasion: "", intensity: "" };

export function Guide() {
  const [at, setAt] = useState(0);
  const [a, setA] = useState<Answers>(start);
  const top = useRef<HTMLDivElement>(null);
  const done = at === steps.length;
  const step = steps[Math.min(at, steps.length - 1)];
  const value = a[step.key];
  const chosen: string[] = Array.isArray(value) ? value : value ? [value] : [];
  const ready = step.key === "notes" || chosen.length > 0;

  function toggle(v: string) {
    if (step.max === 1) return setA({ ...a, [step.key]: v });
    const next = chosen.includes(v) ? chosen.filter((x) => x !== v) : [...chosen, v].slice(-step.max);
    setA({ ...a, [step.key]: next });
  }
  function go(n: number) {
    setAt(n);
    const el = top.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView();
  }
  const matches = done ? recommend(a) : [];

  return (
    <MotionConfig reducedMotion="user">
      <div ref={top} className="wrap scroll-mt-28 py-14 lg:py-20">
        <div className="flex items-center gap-4">
          <p className="caps num" role="status">{done ? "Your matches" : `Question ${at + 1} of ${steps.length}`}</p>
          <div aria-hidden="true" className="h-px flex-1 bg-ink/15"><div className="h-px bg-amber transition-[width] duration-700" style={{ width: `${(at / steps.length) * 100}%` }} /></div>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={at} initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -32 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
            {done ? (
              <section aria-labelledby="matches" className="mt-10">
                <h2 id="matches" className="display text-[clamp(2.25rem,1.4rem+3.5vw,4.5rem)]">Three that <em>sound like you.</em></h2>
                <p className="mt-3 text-umber">Scored on your family, notes, occasion and intensity. A starting point, not a verdict.</p>
                <ol className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                  {matches.map((m, i) => (
                    <li key={m.product.slug} className="min-w-0">
                      <p className="caps num mb-3 flex justify-between border-b border-ink/15 pb-2"><span>{i === 0 ? "Closest match" : `Also consider`}</span><span>{m.percent}%</span></p>
                      <Tile product={m.product} tall />
                      <p className="mt-3 text-sm text-umber">{m.reasons.length ? `Why: ${m.reasons.join(", ")}.` : "A broader suggestion near your preferences."}</p>
                    </li>
                  ))}
                </ol>
                <div className="mt-12 flex flex-wrap gap-4"><Btn onClick={() => { setA(start); go(0); }}><RotateCcw className="size-4" aria-hidden="true" />Start again</Btn><Btn variant="line" onClick={() => go(steps.length - 1)}>Change an answer</Btn><BtnLink href="/shop" variant="line">Browse everything</BtnLink></div>
              </section>
            ) : (
              <fieldset className="mt-10">
                <legend className="display text-[clamp(2.25rem,1.4rem+3.5vw,4.5rem)]">{step.title}</legend>
                <p className="mt-3 text-umber">{step.help}</p>
                <div className={cn("mt-8 grid grid-cols-1 gap-3 min-[26rem]:grid-cols-2", step.options.length > 5 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
                  {step.options.map((o) => {
                    const on = chosen.includes(o.value);
                    return (
                      <button key={o.value} type="button" aria-pressed={on} onClick={() => toggle(o.value)} className={cn("min-w-0 border p-6 text-left transition-colors duration-300", on ? "border-obsidian bg-obsidian text-ivory" : "border-ink/20 hover:border-ink")}>
                        <span className="display block text-3xl">{o.label}</span>
                        {o.hint && <span className="mt-1 block text-sm opacity-70">{o.hint}</span>}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}
          </motion.div>
        </AnimatePresence>
        {!done && (
          <div className="mt-10 flex flex-wrap justify-between gap-3">
            <Btn variant="line" disabled={at === 0} onClick={() => go(at - 1)}><ArrowLeft className="size-4" aria-hidden="true" />Back</Btn>
            <Btn disabled={!ready} onClick={() => go(at + 1)}>{at === steps.length - 1 ? "Reveal my matches" : step.key === "notes" && !chosen.length ? "Skip" : "Continue"}<ArrowRight className="size-4" aria-hidden="true" /></Btn>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
