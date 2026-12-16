"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Camera, Play, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    title: "Wedding Photography",
    description: "Timeless imagery that captures the emotion of your big day.",
    icon: <Camera className="h-5 w-5" />,
    gradient: "from-indigo-500 to-indigo-700",
  },
  {
    title: "Cinematic Videography",
    description: "Motion films you'll cherish for generations.",
    icon: <Play className="h-5 w-5" />,
    gradient: "from-emerald-500 to-emerald-700",
  },
  {
    title: "Pre-Wedding Shoots",
    description: "Your love story, beautifully told in cinematic frames.",
    icon: <Sparkles className="h-5 w-5" />,
    gradient: "from-purple-500 to-purple-700",
  },
  {
    title: "Corporate Branding",
    description: "Professional imagery that elevates your brand identity.",
    icon: <Star className="h-5 w-5" />,
    gradient: "from-blue-500 to-blue-700",
  },
];

const metrics = [
  { label: "Years Experience", value: "10+" },
  { label: "Weddings Captured", value: "450+" },
  { label: "Happy Couples", value: "800+" },
  { label: "Countries", value: "12" },
];

const revealVariants = {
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

export default function HomeClient() {
  return (
    <div className="min-h-screen bg-primary text-text-primary selection:bg-brand-primary/30 selection:text-white">
      <main id="main-content">
        {/* Hero Section */}
        <section className="relative h-[100vh] w-full overflow-hidden flex items-center justify-center pt-20">
          {/* Ambient Glow */}
          <div className="absolute inset-0 z-0">
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-primary/20 blur-[120px] animate-float" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-brand-primary/10 blur-[120px] animate-float" style={{ animationDelay: "3s" }} />
          </div>

          {/* Background Image */}
          <div className="absolute inset-0 z-10">
            <Image
              src="https://images.unsplash.com/photo-1516035069371-29a1b2440342?w=1920&q=80"
              alt="Hero background"
              fill
              sizes="100vw"
              className="w-full h-full object-cover object-center opacity-40"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80" />
          </div>

          <div className="relative z-30 px-6 max-w-4xl mx-auto text-center">
            {/* Announcement Pill */}
            <motion.div
              variants={revealVariants}
              initial="hidden"
              animate="visible"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 backdrop-blur-md text-brand-primary text-[10px] font-semibold uppercase tracking-wider mb-8 border border-brand-primary/30 shadow-glow"
            >
              <Sparkles className="h-3 w-3" />
              Now Booking 2027 Weddings
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={revealVariants}
              initial="hidden"
              animate="visible"
              className="text-display-1 text-white mb-8"
            >
              Moments That Last<br />
              <span className="text-gradient">A Lifetime</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={revealVariants}
              initial="hidden"
              animate="visible"
              className="text-lg md:text-xl text-text-secondary mb-12 max-w-2xl mx-auto leading-relaxed font-light"
            >
              Hyderabad's most trusted name in wedding photography, pre-wedding shoots, and cinematic videography.
            </motion.p>

            {/* Dual CTAs */}
            <motion.div
              variants={revealVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col sm:flex-row gap-5 justify-center"
            >
              <div className="relative group inline-block">
                <div className="absolute inset-0 w-full h-full bg-brand-primary/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />
                <Button variant="brand" size="lg" asChild className="px-10 py-4 z-10 relative overflow-hidden shadow-glow hover:shadow-brand/60">
                  <Link href="/booking">
                    Book Your Session <ArrowRight className="ml-3 h-5 w-5" />
                  </Link>
                </Button>
              </div>
              <Button variant="outline" size="lg" asChild className="px-10 py-4 border-white/20 text-white hover:text-white hover:border-brand-primary/60">
                <Link href="/packages">View Packages</Link>
              </Button>
            </motion.div>

            {/* Product Preview / UI Mockup */}
            <motion.div
              variants={{
                hidden: { opacity: 0, scale: 0.9 },
                visible: { opacity: 1, scale: 1, transition: { duration: 1, delay: 0.3 } },
              }}
              initial="hidden"
              animate="visible"
              className="mt-20 relative"
            >
              <div className="relative rounded-3xl border border-border/50 bg-card/30 backdrop-blur-md shadow-card-hover overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/10 to-transparent" />
                <Image
                  src="https://images.unsplash.com/photo-1519741497674-611481863152?w=1200&q=80"
                  alt="Product preview"
                  fill
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-card/90 to-transparent">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">Wedding Collection 2027</h3>
                      <p className="text-text-muted text-sm mt-1">45 premium images delivered in 4 weeks</p>
                    </div>
                    <Button variant="ghost" size="sm" className="px-4 py-2 border border-white/20 hover:bg-white/10">
                      View Gallery
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Bento Grid Features */}
        <section className="section-premium bg-secondary">
          <div className="container-premium">
            <div className="text-center mb-16">
              <motion.div variants={revealVariants} initial="hidden" animate="visible" className="inline-flex items-center gap-2 mb-6">
                <span className="w-24 h-[1px] bg-border" />
                <h2 className="text-display-2 text-text-primary">Our Expertise</h2>
                <span className="w-24 h-[1px] bg-border" />
              </motion.div>
              <motion.p variants={revealVariants} initial="hidden" animate="visible" className="text-text-secondary max-w-2xl mx-auto leading-relaxed">
                Every frame tells a story. We capture yours with precision, artistry, and soul.
              </motion.p>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {services.map((service, idx) => (
                <motion.div
                  key={service.title}
                  variants={staggerItem}
                  custom={idx}
                  whileHover={{ y: -8 }}
                  className="bento-item group relative p-8 rounded-3xl border-premium bg-card/50 backdrop-blur-sm"
                >
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br {service.gradient} flex items-center justify-center mb-6 shadow-lg shadow-[service.gradient]/30">
                    {service.icon}
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mb-3">{service.title}</h3>
                  <p className="text-text-muted text-sm leading-relaxed">{service.description}</p>
                  <div className="mt-8 pt-6 border-t border-border/30 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowRight className="h-4 w-4 text-brand-primary" />
                    <span className="text-xs font-semibold text-text-secondary">Learn more</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Social Proof / Metrics */}
        <section className="py-20 bg-primary border-t border-border/30">
          <div className="container-premium">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
              <motion.div variants={revealVariants} initial="hidden" animate="visible" className="flex-1">
                <h2 className="text-display-2 text-white mb-4">Trusted by Couples Worldwide</h2>
                <p className="text-text-muted">Join hundreds of couples who chose us for their most important day.</p>
              </motion.div>
              <motion.div variants={revealVariants} initial="hidden" animate="visible" className="hidden md:flex gap-8 items-center">
                {metrics.map((m) => (
                  <div key={m.label} className="text-center">
                    <div className="text-3xl font-display font-bold text-white tabular-nums">{m.value}</div>
                    <div className="text-xs text-text-muted uppercase tracking-wider">{m.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Logo Bar */}
            <div className="flex items-center justify-center gap-12 px-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-8 flex items-center justify-center border border-border/30 rounded-full px-4 bg-card/20">
                  <Star className="h-4 w-4 text-text-muted" />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
