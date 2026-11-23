import { cn } from "./utils";

export type ButtonVariant = "primary" | "secondary";

const baseStyles =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primary-foreground hover:opacity-90",
  secondary:
    "border border-border bg-background text-foreground hover:bg-secondary",
};

export function buttonStyles(variant: ButtonVariant, className?: string) {
  return cn(baseStyles, variantStyles[variant], className);
}
