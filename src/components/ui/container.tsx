import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
type Props=HTMLAttributes<HTMLDivElement>&{children:ReactNode};
export function Container({children,className,...props}:Props){return <div className={cn("container-shell",className)} {...props}>{children}</div>;}
