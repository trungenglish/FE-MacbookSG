import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
type Props = HTMLAttributes<HTMLSpanElement> & { children: ReactNode; tone?: "orange"|"dark"|"light" };
const tones={orange:"border border-brand-400/20 bg-brand-500/10 text-brand-300",dark:"border border-white/10 bg-white/10 text-white/80",light:"border border-line bg-white text-muted"};
export function Badge({children,tone="light",className,...props}:Props){return <span className={cn("inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-bold",tones[tone],className)} {...props}>{children}</span>;}
