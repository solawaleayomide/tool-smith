import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export const inputStyles =
  "h-9 w-full rounded border border-zinc-800 bg-zinc-950 px-3 py-2  text-sm text-zinc-100 outline-none placeholder:text-zinc-600 focus:border-zinc-600";

export function Input({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(inputStyles, className)} {...props} />;
}
