import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

export function Button({
  className,
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex h-9 items-center justify-center gap-2 rounded border px-3 text-sm disabled:opacity-50",
        variant === "primary"
          ? "border-white bg-white text-black hover:opacity-80"
          : "border-zinc-800 bg-zinc-950 text-zinc-200 hover:opacity-80",
        className,
      )}
      {...props}
    />
  );
}
