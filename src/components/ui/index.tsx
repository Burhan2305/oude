import Link from "next/link";
import { cn } from "@/lib/utils";

const variants = {
  solid: "bg-obsidian text-ivory hover:bg-smoke",
  gold: "bg-gold text-obsidian hover:bg-[#dbc59d]",
  line: "border border-current hover:bg-obsidian hover:text-ivory hover:border-obsidian",
  lineLight: "border border-ivory/40 text-ivory hover:bg-ivory hover:text-obsidian hover:border-ivory",
};
export type Variant = keyof typeof variants;
export const btn = (v: Variant = "solid") =>
  cn("caps inline-flex min-h-12 items-center justify-center gap-3 px-7 text-center transition-colors duration-500 disabled:pointer-events-none disabled:opacity-45", variants[v]);

export function Btn({ variant, className, type = "button", ...p }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button type={type} className={cn(btn(variant), className)} {...p} />;
}
export function BtnLink({ href, variant, className, children }: { href: string; variant?: Variant; className?: string; children: React.ReactNode }) {
  return <Link href={href} className={cn(btn(variant), className)}>{children}</Link>;
}
export function TextLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return <Link href={href} className={cn("caps link-draw inline-flex min-h-11 items-center", className)}>{children}</Link>;
}

export function Field({ id, label, error, hint, className, children }: { id: string; label: string; error?: string; hint?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="caps block opacity-70">{label}</label>
      {children}
      {error ? <p id={`${id}-err`} className="mt-1.5 text-sm text-alert">{error}</p> : hint ? <p className="mt-1.5 text-xs opacity-65">{hint}</p> : null}
    </div>
  );
}
