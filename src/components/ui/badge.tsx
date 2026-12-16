"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "destructive" | "outline" | "brand" | "success" | "warning";
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(({ className, variant, ...props }, ref) => {
  const variants: Record<string, string> = {
    default: "bg-transparent text-text-foreground border-border",
    secondary: "bg-secondary text-secondary-foreground",
    destructive: "bg-red-500 text-white",
    outline: "bg-transparent border border-border",
    brand: "bg-brand-primary text-white",
    success: "bg-green-500 text-white",
    warning: "bg-amber-500 text-white",
  };

  return (
    <div
      ref={ref}
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        variants[variant ?? "default"],
        className
      )}
      {...props}
    />
  );
});

Badge.displayName = "Badge";

export { Badge };
