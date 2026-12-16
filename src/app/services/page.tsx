"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Camera, Video, Sparkles, Drone, Palette, Users } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    title: "Wedding Photography",
    icon: <Camera className="h-6 w-6" />,
    description:
      "Complete wedding day coverage from pre-wedding rituals to the reception. We capture every emotion, every detail, and every candid moment.",
    features: ["Full day coverage", "Candid shots", "Portrait sessions", "Edited high-res images", "Online gallery"],
  },
  {
    title: "Wedding Videography",
    icon: <Video className="h-6 w-6" />,
    description:
      "Cinematic wedding films that tell your love story. From the first look to the last dance, we create films you'll treasure forever.",
    features: ["Cinematic storytelling", "Full HD/4K video", "Same-day edit option", "Highlight film", "Full ceremony coverage"],
  },
  {
    title: "Pre-Wedding Photography",
    icon: <Sparkles className="h-6 w-6" />,
    description:
      "Celebrate your love story before the big day with a beautifully directed pre-wedding shoot at stunning locations.",
    features: ["Location scouting", "Professional direction", "Multiple outfit changes", "Edited images", "Print-ready files"],
  },
  {
    title: "Corporate Photography",
    icon: <Users className="h-6 w-6" />,
    description:
      "Professional corporate photography for events, headshots, branding, and more. Elevate your business image.",
    features: ["Event coverage", "Corporate headshots", "Brand photography", "Product photography", "Quick turnaround"],
  },
  {
    title: "Drone Photography",
    icon: <Drone className="h-6 w-6" />,
    description:
      "Aerial photography and videography for stunning perspectives of your venue, event, or property.",
    features: ["Aerial photos", "Aerial video", "Licensed drone pilot", "4K video", "Unique perspectives"],
  },
  {
    title: "Product Photography",
    icon: <Palette className="h-6 w-6" />,
    description:
      "High-quality product photography for e-commerce, catalogs, and marketing materials. Make your products shine.",
    features: ["Studio setup", "White background", "Lifestyle shots", "Image retouching", "Web-optimized files"],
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

export default function ServicesPage() {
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
            <h1 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">Our Services</h1>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              From intimate weddings to grand corporate events, we offer comprehensive photography and videography services.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-3 gap-8"
          >
            {services.map((service) => (
              <motion.div
                key={service.title}
                variants={staggerItem}
                whileHover={cardHover.hover}
                whileTap={{ scale: 0.98 }}
              >
                <Card className="group hover:border-brand-primary/50 transition-all duration-300">
                  <CardHeader className="flex flex-col items-center text-center pb-6">
                    <div className="w-16 h-16 rounded-full bg-brand-light flex items-center justify-center mb-4 group-hover:bg-brand-primary group-hover:text-white transition-colors duration-300">
                      {service.icon}
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-text-secondary text-sm mb-6">{service.description}</p>
                    <ul className="space-y-2 text-xs text-text-muted">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Link
                      href={`/services/${service.title.toLowerCase().replace(/\s+/g, "-")}`}
                      className="w-full py-2 text-center text-sm font-medium text-brand-primary hover:bg-accent rounded-lg transition-colors"
                    >
                      View Details
                    </Link>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-brand-dark text-white">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl font-bold mb-4">Why Choose Ahladha Productions?</h2>
            <p className="text-brand-light/90 max-w-2xl mx-auto">
              We combine technical expertise with artistic vision to deliver photographs and films that exceed expectations.
            </p>
          </motion.div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-3 gap-8 text-center"
          >
            <motion.div variants={staggerItem}>
              <div className="text-3xl font-bold text-brand-primary mb-2">10+</div>
              <div className="text-brand-light text-sm">Years Experience</div>
            </motion.div>
            <motion.div variants={staggerItem}>
              <div className="text-3xl font-bold text-brand-primary mb-2">500+</div>
              <div className="text-brand-light text-sm">Events Covered</div>
            </motion.div>
            <motion.div variants={staggerItem}>
              <div className="text-3xl font-bold text-brand-primary mb-2">99%</div>
              <div className="text-brand-light text-sm">Client Satisfaction</div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

