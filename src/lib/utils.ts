import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...i: ClassValue[]) => twMerge(clsx(i));
export const pkr = (n: number) => `PKR ${n.toLocaleString("en-US")}`;
export const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
export const phoneOk = (v: string) => /^(\+92|0092|0)3\d{9}$/.test(v.replace(/[\s-]/g, ""));
