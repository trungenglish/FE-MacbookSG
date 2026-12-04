"use client";
import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
type Variant = "primary" | "secondary" | "outline" | "outline-dark" | "ghost";
type Props = ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode; variant?: Variant; size?: "sm"|"md"|"lg"; href?: string; className?: string };
const variants: Record<Variant,string> = {
  primary:"bg-brand-500 text-white shadow-sm hover:bg-brand-600 active:bg-brand-700",
  secondary:"bg-ink text-white hover:bg-[#30343b]",
  outline:"border border-line bg-white text-ink hover:border-brand-300 hover:text-brand-700",
  "outline-dark":"border border-white/25 bg-white/5 text-white hover:border-white/50 hover:bg-white/10",
  ghost:"bg-transparent text-ink hover:bg-black/5"
};
const sizes = { sm:"min-h-9 px-3.5 text-xs", md:"min-h-11 px-5 text-sm", lg:"min-h-13 px-6 py-3.5 text-sm" };
export function Button({children,variant="primary",size="md",href,className,type="button",...props}:Props) {
  const classes=cn("focus-ring inline-flex items-center justify-center gap-2 rounded-full font-bold transition duration-200 disabled:pointer-events-none disabled:opacity-50",variants[variant],sizes[size],className);
  return href ? <Link href={href} className={classes}>{children}</Link> : <button type={type} className={classes} {...props}>{children}</button>;
}
