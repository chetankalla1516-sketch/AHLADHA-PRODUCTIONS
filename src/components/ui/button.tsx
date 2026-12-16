"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "brand";
  size?: "default" | "sm" | "lg" | "icon";
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    const variants = {
      variant: {
        default: "bg-brand-primary text-white hover:bg-brand-dark focus-visible:ring-2 focus-visible:ring-brand-primary/20 focus-visible:ring-offset-2 transition-all duration-300",
        destructive: "bg-red-500 text-white hover:bg-red-600 focus-visible:ring-2 focus-visible:ring-red-500/20 focus-visible:ring-offset-2 transition-all duration-300",
        outline: "border border-border bg-background hover:bg-brand-primary/5 hover:text-brand-primary focus-visible:ring-2 focus-visible:ring-brand-primary/20 focus-visible:ring-offset-2 transition-all duration-300",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-all duration-300",
        ghost: "hover:bg-accent/10 hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-all duration-300",
        brand: "bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-dark text-white hover:from-brand-dark hover:to-brand-secondary hover:text-white focus-visible:ring-2 focus-visible:ring-brand-primary/30 focus-visible:ring-offset-2 transition-all duration-300 shadow-sm hover:shadow-md",
      },
      size: {
        default: "h-10 px-4 py-2 font-medium rounded-md",
        sm: "h-9 px-3 text-sm rounded-md",
        lg: "h-11 px-8 text-lg rounded-lg font-display",
        icon: "h-10 w-10 rounded-md",
      },
    };

    return (
      <Comp
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap disabled:pointer-events-none disabled:opacity-50",
          variants.variant[variant ?? "default"],
          variants.size[size ?? "default"],
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };
