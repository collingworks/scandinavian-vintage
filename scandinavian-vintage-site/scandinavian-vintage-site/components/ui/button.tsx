import * as React from "react";
import { cn } from "@/components/ui/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "icon";
};

export function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-medium rounded-2xl transition focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none text-sm";
  const variants = {
    default:
      "bg-black text-white hover:opacity-90 focus:ring-black px-4 py-2",
    outline:
      "bg-white border border-neutral-300 text-neutral-900 hover:border-neutral-400 focus:ring-neutral-400 px-4 py-2",
    ghost: "bg-transparent text-neutral-900 px-2 py-2",
  } as const;
  const sizes = {
    default: "h-10",
    icon: "h-10 w-10 p-0",
  } as const;

  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}
