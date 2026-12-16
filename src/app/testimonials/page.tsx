"use client";

import { motion } from "framer-motion";
import { Star, Camera, Quote } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import Image from "next/image";

const testimonials = [
  {
    name: "Priya & Rajesh",
    role: "Wedding Couple - December 2024",
    rating: 5,
    content: "Ahladha Productions captured our wedding day perfectly. Every emotion, every detail - beautifully documented. The team was professional, friendly, and made us feel so comfortable.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    service: "Wedding Photography",
  },
  {
    name: "Sneha Reddy",
    role: "Corporate Client - November 2024",
    rating: 5,
    content: "Exceptional work! Our corporate event photography turned out amazing. The team understood our brand requirements perfectly.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    service: "Corporate Photography",
  },
  {
    name: "Karthik & Anjali",
    role: "Pre-Wedding Couple - October 2024",
    rating: 5,
    content: "The pre-wedding shoot was an incredible experience. Stunning locations, great direction, and beautiful photographs we'll cherish forever.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    service: "Pre-Wedding Photography",
  },
  {
    name: "Meera Rao",
    role: "Maternity Shoot - September 2024",
    rating: 5,
    content: "Beautiful maternity photographs that capture this special phase of life. The photographer was patient and creative.",
    image: "https://images.unsplash.com/photo-1527748382441-4d60e2c8c889?w=200&q=80",
    service: "Maternity Photography",
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, } },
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
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, } },
};

const cardHover = {
  rest: { scale: 1, boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)" },
  hover: { scale: 1.02, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" },
};

export default function TestimonialsPage() {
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
            <h1 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">Client Testimonials</h1>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              Hear from couples and clients who trusted us with their most precious moments.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.name}
                variants={staggerItem}
                whileHover={cardHover.hover}
                whileTap={{ scale: 0.98 }}
              >
                <Card className="hover:border-brand-primary/50 transition-all">
                  <CardContent className="pb-6">
                    <div className="flex items-center gap-2 mb-4">
                      {[1, 2, 3, 4, 5].map((star, idx) => (
                        <span key={idx} className={`h-5 w-5 ${idx < t.rating ? "text-yellow-400" : "text-muted-foreground"}`}>
                          ★
                        </span>
                      ))}
                    </div>
                    <Quote className="h-6 w-6 text-brand-primary mb-4" />
                    <p className="text-text-secondary text-lg italic mb-6">"{t.content}"</p>
                    <div className="flex items-center gap-3">
                      <Image src={t.image} alt={t.name} className="h-10 w-10 rounded-full" priority />
                      <div>
                        <p className="font-semibold text-text-primary">{t.name}</p>
                        <p className="text-xs text-text-muted">{t.role}</p>
                        <p className="text-xs text-brand-primary font-medium">{t.service}</p>
                      </div>
                    </div>
                  </CardContent>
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
              Want to share your experience? We'd love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

