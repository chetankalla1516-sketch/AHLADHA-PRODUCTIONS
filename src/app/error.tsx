"use client";

import { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({ reset }: { reset: () => void }) {
  useEffect(() => {
    console.error("Error boundary caught an error");
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary">
      <div className="text-center px-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-border mb-6">
          <ArrowRight className="h-8 w-8 text-text-muted" />
        </div>
        <h1 className="text-display-2 text-white mb-4">Something went wrong</h1>
        <p className="text-text-muted mb-8 max-w-sm mx-auto">
          We encountered an unexpected error. Please try again or contact us if the issue persists.
        </p>
        <Button variant="brand" onClick={() => reset()}>
          Try Again
        </Button>
      </div>
    </div>
  );
}
