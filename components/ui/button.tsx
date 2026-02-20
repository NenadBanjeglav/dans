import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const variantClasses = {
  primary:
    "border-transparent bg-primary text-primary-text hover:bg-primary-hover active:bg-primary-active",
  secondary:
    "border-brand-200 bg-brand-50 text-brand-900 hover:bg-brand-100 active:bg-brand-200",
  ghost: "border-border bg-surface text-text-body hover:bg-surface-muted active:bg-brand-50",
} as const;

const sizeClasses = {
  sm: "h-10 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-12 px-7 text-base",
} as const;

type ButtonVariant = keyof typeof variantClasses;
type ButtonSize = keyof typeof sizeClasses;

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  );
}
