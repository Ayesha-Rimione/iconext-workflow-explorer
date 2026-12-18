import * as React from "react";
import { cn } from "@/src/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg" | "icon";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8500] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] disabled:pointer-events-none disabled:opacity-45 cursor-pointer rounded-[4px]",
          variant === "primary" &&
            "bg-[#FF8500] text-[#080808] hover:bg-[#FF6B00] active:translate-y-px font-semibold",
          variant === "secondary" &&
            "bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[#FF8500] hover:text-[#FF8500]",
          variant === "outline" &&
            "bg-transparent text-[var(--text-primary)] border border-[var(--border-strong)] hover:border-[#FF8500] hover:text-[#FF8500]",
          variant === "ghost" &&
            "bg-transparent text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]",
          size === "sm" && "h-9 px-3 text-xs",
          size === "md" && "h-10 px-4 text-xs tracking-wide",
          size === "lg" && "h-11 px-6 text-sm tracking-wide",
          size === "icon" && "h-10 w-10 p-0",
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
