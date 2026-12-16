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
        default: "bg-brand-primary text-white hover:bg-brand-dark focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2",
        destructive: "bg-red-500 text-white hover:bg-red-600 focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        ghost: "hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        brand: "bg-gradient-to-r from-brand-primary to-brand-secondary text-white hover:from-brand-dark hover:to-brand-secondary focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2",
      },
      size: {
        default: "h-10 px-4 py-2 font-medium rounded-md",
        sm: "h-9 px-3 text-sm rounded-md",
        lg: "h-11 px-8 text-lg rounded-lg",
        icon: "h-10 w-10 rounded-md",
      },
    };

    return (
      <Comp
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap transition-all duration-200 disabled:pointer-events-none disabled:opacity-50",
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
