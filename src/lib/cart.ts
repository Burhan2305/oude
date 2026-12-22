"use client";

import { useSyncExternalStore } from "react";
import { getProduct, priceOf, type Product } from "@/content/products";
import { FREE_SHIPPING_FROM, SHIPPING_FEE } from "@/content/site";

/** Browser-persisted cart, demo profile and saved enquiries. */
export type Line = { slug: string; ml: number; qty: number };
export type Profile = { name: string; email: string; phone: string; address: string; city: string; postal: string };
export type Enquiry = { ref: string; at: string; method: string; total: number; items: string[] };
type State = { lines: Line[]; profile: Profile | null; enquiries: Enquiry[] };

const KEY = "oude-store-v1";
const MAX = 10;
const empty: State = { lines: [], profile: null, enquiries: [] };
let state: State | null = null;
const listeners = new Set<() => void>();

const valid = (l: Line) => {
  const p = getProduct(l.slug);
  return Boolean(p && p.stock !== "Sold out" && priceOf(p, l.ml) && l.qty > 0);
};

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw) as State;
      return { lines: (s.lines ?? []).filter(valid).map((l) => ({ ...l, qty: Math.min(MAX, Math.floor(l.qty)) })), profile: s.profile ?? null, enquiries: s.enquiries ?? [] };
    }
  } catch {
    /* unreadable storage: start empty */
  }
  return empty;
}

const read = () => (state ??= load());

function write(next: State) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage blocked: keep for this visit */
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  const sync = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    state = load();
    l();
  };
  window.addEventListener("storage", sync);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", sync);
  };
}

/** The server and the first client render see an empty store, so markup always matches. */
export const useStore = () => useSyncExternalStore(subscribe, read, () => empty);

export function totals(lines: Line[]) {
  const subtotal = lines.reduce((n, l) => n + (priceOf(getProduct(l.slug)!, l.ml) ?? 0) * l.qty, 0);
  const shipping = !lines.length || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
  return { subtotal, shipping, total: subtotal + shipping, count: lines.reduce((n, l) => n + l.qty, 0) };
}

const same = (a: Line, slug: string, ml: number) => a.slug === slug && a.ml === ml;

export const cart = {
  add(p: Product, ml: number, qty = 1) {
    if (p.stock === "Sold out") return;
    const s = read();
    const found = s.lines.find((l) => same(l, p.slug, ml));
    write({ ...s, lines: found ? s.lines.map((l) => (l === found ? { ...l, qty: Math.min(MAX, l.qty + qty) } : l)) : [...s.lines, { slug: p.slug, ml, qty: Math.min(MAX, qty) }] });
    drawer.set(true);
  },
  setQty(slug: string, ml: number, qty: number) {
    const s = read();
    write({ ...s, lines: s.lines.flatMap((l) => (same(l, slug, ml) ? (qty < 1 ? [] : [{ ...l, qty: Math.min(MAX, qty) }]) : [l])) });
  },
  setSize(slug: string, from: number, to: number) {
    const s = read();
    const moving = s.lines.find((l) => same(l, slug, from));
    if (!moving || from === to) return;
    const target = s.lines.find((l) => same(l, slug, to));
    write({
      ...s,
      lines: target
        ? s.lines.filter((l) => l !== moving).map((l) => (l === target ? { ...l, qty: Math.min(MAX, l.qty + moving.qty) } : l))
        : s.lines.map((l) => (l === moving ? { ...l, ml: to } : l)),
    });
  },
  remove(slug: string, ml: number) {
    const s = read();
    write({ ...s, lines: s.lines.filter((l) => !same(l, slug, ml)) });
  },
  clear() {
    write({ ...read(), lines: [] });
  },
  saveProfile(profile: Profile | null) {
    write({ ...read(), profile });
  },
  saveEnquiry(e: Enquiry) {
    const s = read();
    write({ ...s, enquiries: [e, ...s.enquiries].slice(0, 8) });
  },
  clearEnquiries() {
    write({ ...read(), enquiries: [] });
  },
};

let open = false;
const openers = new Set<() => void>();
export const drawer = {
  set(v: boolean) {
    open = v;
    openers.forEach((l) => l());
  },
  use: () =>
    useSyncExternalStore(
      (l) => {
        openers.add(l);
        return () => {
          openers.delete(l);
        };
      },
      () => open,
      () => false,
    ),
};
