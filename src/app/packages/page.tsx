"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Package {
  id: string;
  name: string;
  slug: string;
  type: string;
  starting_price: number;
  promotional_price: number | null;
  is_featured: boolean;
  is_active: boolean;
  description: string | null;
}

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const cardHover = {
  rest: { scale: 1, boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)" },
  hover: { scale: 1.02, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" },
};

export default function PackagesPage() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/packages")
      .then((r) => r.json())
      .then((data) => {
        setPackages(data.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
          <ArrowRight className="h-8 w-8 text-brand-primary animate-spin" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="text-center mb-16"
          >
            <h1 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">Packages & Pricing</h1>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              Choose from our carefully designed packages or contact us for a custom quotation tailored to your needs.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-3 gap-8"
          >
            {packages.map((pkg) => (
              <motion.div
                key={pkg.id}
                variants={staggerItem}
                whileHover={cardHover.hover}
                whileTap={{ scale: 0.98 }}
              >
                <Card
                  className={cn(
                    "relative group transition-all duration-300",
                    pkg.is_featured ? "border-brand-primary ring-2 ring-brand-primary" : ""
                  )}
                >
                  {pkg.is_featured && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge variant="brand">Most Popular</Badge>
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-xl">{pkg.name}</CardTitle>
                    <p className="text-text-muted text-sm">{pkg.description}</p>
                    <div className="mt-4 flex items-center gap-2">
                      <span className="text-2xl font-bold text-text-primary">
                        ₹{pkg.starting_price.toLocaleString("en-IN")}
                      </span>
                      {pkg.promotional_price && (
                        <span className="text-lg font-medium text-brand-primary line-through">
                          ₹{pkg.promotional_price.toLocaleString("en-IN")}
                        </span>
                      )}
                    </div>
                  </CardHeader>
                  <CardFooter>
                    <Button variant={pkg.is_featured ? "brand" : "outline"} className="w-full" asChild>
                      <Link href={`/packages/${pkg.slug}`}>
                        View Package <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="mt-16 text-center"
          >
            <p className="text-text-secondary mb-4">
              Don't see what you're looking for? We offer custom packages tailored to your specific requirements.
            </p>
            <Button variant="outline" asChild>
              <Link href="/contact">Request Custom Quotation</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
