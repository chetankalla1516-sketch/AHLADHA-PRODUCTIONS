"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Camera, Sparkles, Heart, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const services = [
  {
    title: "Wedding Photography",
    description: "Capturing every emotion of your big day with timeless elegance.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863152?w=1200&q=80",
    category: "Wedding",
  },
  {
    title: "Pre-Wedding Shoot",
    description: "Your love story, beautifully told in cinematic frames.",
    image: "https://images.unsplash.com/photo-1530434878728-9e67165b871a?w=1200&q=80",
    category: "Pre-Wedding",
  },
  {
    title: "Wedding Videography",
    description: "Cinematic films you'll cherish for generations.",
    image: "https://images.unsplash.com/photo-1533746134030-15dc611c6046?w=1200&q=80",
    category: "Videography",
  },
  {
    title: "Corporate Photography",
    description: "Professional imagery that elevates your brand identity.",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1200&q=80",
    category: "Corporate",
  },
];

const testimonials = [
  {
    name: "Priya & Rajesh",
    role: "Wedding Couple",
    content:
      "Ahladha Productions captured our wedding day perfectly. Every moment was beautifully documented with an artistic eye that truly moved us.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
  },
  {
    name: "Sneha Reddy",
    role: "Corporate Client",
    content:
      "Professional team with exceptional attention to detail. Our corporate event photography turned out stunning beyond expectations.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
  },
  {
    name: "Karthik & Anjali",
    role: "Pre-Wedding Couple",
    content:
      "The pre-wedding shoot was an incredible experience. The team made us feel completely comfortable in front of the camera.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  },
];

const packages = [
  {
    name: "Essential",
    price: "₹25,000",
    description: "Perfect for intimate celebrations",
    features: ["4 hours coverage", "50 edited photos", "Online gallery", "Basic retouching"],
    featured: false,
  },
  {
    name: "Signature",
    price: "₹45,000",
    description: "Our most popular choice",
    features: ["8 hours coverage", "150 edited photos", "Online gallery", "Advanced editing", "2 photographers"],
    featured: true,
  },
  {
    name: "Grand",
    price: "₹75,000",
    description: "The complete luxury experience",
    features: ["12 hours coverage", "300 edited photos", "Premium album", "Cinematic video", "Drone coverage", "3 photographers"],
    featured: false,
  },
];

const revealVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 1 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const heroTextVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.2 },
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-primary text-text-primary selection:bg-gold/30 selection:text-white">
      {/* Hero Section */}
      <section className="relative h-[100vh] w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1516035069371-29a1b2440342?w=1920&q=80"
            alt="Hero background"
            fill
            sizes="100vw"
            className="w-full h-full object-cover object-center animate-ken-burns"
            priority
          />
          <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
          <div className="absolute inset-0 z-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMSkiLz48L3N2Zz4=')] opacity-30 pointer-events-none" />
        </div>

        <div className="relative z-30 px-6 text-center max-w-5xl mx-auto">
          <motion.div
            variants={heroTextVariants}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-gold text-xs font-medium uppercase tracking-[0.2em] mb-12 border border-white/20 shadow-gold"
          >
            <Sparkles className="h-3 w-3" />
            Premium Photography &amp; Videography
          </motion.div>
          <motion.h1
            variants={heroTextVariants}
            initial="hidden"
            animate="visible"
            className="font-display text-6xl md:text-8xl font-bold text-white mb-10 leading-[1.05] tracking-tighter"
          >
            Moments That Last<br />
            <span className="text-gradient">A Lifetime</span>
          </motion.h1>
          <motion.p
            variants={heroTextVariants}
            initial="hidden"
            animate="visible"
            className="text-lg md:text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed font-light"
          >
            Ahladha Productions — Hyderabad's most trusted name in wedding photography, pre-wedding shoots, and cinematic videography.
          </motion.p>
          <motion.div
            variants={heroTextVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col sm:flex-row gap-5 justify-center"
          >
            <div className="relative group inline-block">
              <div className="absolute inset-0 w-full h-full bg-gold/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />
              <Button variant="brand" size="lg" asChild className="px-10 py-3.5 z-10 relative overflow-hidden">
                <Link href="/booking">
                  Book Your Session <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <Button variant="outline" size="lg" asChild className="px-10 py-3.5 border-white/30 text-white hover:text-white hover:border-white">
              <Link href="/packages">
                View Packages
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Services Section - Asymmetric Layout */}
      <section className="section-premium bg-primary">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={revealVariants}
            initial="hidden"
            animate="visible"
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-4 mb-8">
              <span className="h-[1px] w-20 bg-brand-primary" />
              <h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary">Our Services</h2>
              <span className="h-[1px] w-20 bg-brand-primary" />
            </div>
            <p className="text-text-secondary max-w-2xl mx-auto leading-relaxed text-lg">
              Every frame tells a story. We capture yours with precision, artistry, and soul.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 gap-12"
          >
            {services.map((service, idx) => (
              <motion.div
                key={service.title}
                variants={staggerItem}
                whileHover={{ y: -8 }}
                className={idx % 2 === 0 ? "flex flex-col lg:flex-row-reverse gap-8 items-center" : "flex flex-col lg:flex-row gap-8 items-center"}
              >
                <motion.div
                  variants={staggerItem}
                  className="relative w-full lg:w-1/2 h-[400px] lg:h-full overflow-hidden rounded-3xl border border-border/60 shadow-premium"
                >
                  <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/40 to-transparent" />
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute bottom-6 left-6 z-20">
                    <Badge variant="brand" className="text-xs font-medium uppercase tracking-wider px-3 py-1.5">
                      {service.category}
                    </Badge>
                  </div>
                </motion.div>
                <motion.div
                  variants={staggerItem}
                  className="w-full lg:w-1/2 flex flex-col justify-center"
                  custom={idx}
                >
                  <h3 className="font-display text-3xl font-bold text-text-primary mb-6">{service.title}</h3>
                  <p className="text-text-muted text-lg leading-relaxed mb-8">{service.description}</p>
                  <Link
                    href={`/services/${service.title.toLowerCase().replace(/\s+/g, "-")}`}
                    className="inline-flex items-center gap-2 text-brand-primary font-medium hover:text-brand-secondary transition-colors duration-300"
                  >
                    Explore <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="section-premium bg-brand-dark">
        <div className="mx-auto max-w-7xl px-6 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-[0.03] bg-[radial-gradient(ellipse_80%_50%_at_top,_rgba(180,83,9,0.15)_0%_,transparent_70%)] pointer-events-none" />
          
          <motion.div
            variants={revealVariants}
            initial="hidden"
            animate="visible"
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-4 mb-8">
              <span className="h-[1px] w-20 bg-gold" />
              <h2 className="font-display text-4xl md:text-5xl font-bold text-white">Investment Packages</h2>
              <span className="h-[1px] w-20 bg-gold" />
            </div>
            <p className="text-gold-light/80 max-w-2xl mx-auto leading-relaxed text-lg">
              Thoughtfully designed for every celebration, from intimate gatherings to grand affairs.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-3 gap-8"
          >
            {packages.map((pkg, idx) => (
              <motion.div
                key={pkg.name}
                variants={staggerItem}
                whileHover={{ y: -12 }}
                whileTap={{ scale: 0.98 }}
                className="relative group"
              >
                <Card className={`relative overflow-hidden rounded-3xl border ${
                  pkg.featured
                    ? "border-gold shadow-lg shadow-gold bg-white/5"
                    : "border-border/20 bg-white/10"
                } transition-all duration-500`}>
                  {pkg.featured && (
                    <div className="absolute top-0 right-0 z-20 h-10 w-24 bg-gold text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center">
                      Popular
                    </div>
                  )}
                  <CardHeader className="pt-8">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-2xl font-display font-bold text-white">{pkg.name}</CardTitle>
                      {pkg.featured && (
                        <Badge variant="brand" className="text-xs">Featured</Badge>
                      )}
                    </div>
                    <CardDescription className="mt-4 text-gold-light/70">{pkg.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0 pb-8">
                    <div className="mb-8">
                      <span className="text-5xl font-bold text-white font-display">{pkg.price}</span>
                      <span className="text-sm text-gold-light/60 font-sans uppercase tracking-wider">per event</span>
                    </div>
                    <ul className="space-y-5 text-gold-light/80 text-sm leading-relaxed">
                      {pkg.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <Heart className="h-4 w-4 text-gold mt-1 shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button variant={pkg.featured ? "brand" : "outline"} className="w-full py-3" asChild>
                      <Link href="/packages">
                        Select Package
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-premium bg-primary">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={revealVariants}
            initial="hidden"
            animate="visible"
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-4 mb-8">
              <span className="h-[1px] w-20 bg-brand-primary" />
              <h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary">Client Stories</h2>
              <span className="h-[1px] w-20 bg-brand-primary" />
            </div>
            <p className="text-text-secondary max-w-2xl mx-auto leading-relaxed text-lg">
              Moments captured, memories treasured — hear from those we've photographed.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-3 gap-10"
          >
            {testimonials.map((t, idx) => (
              <motion.div
                key={t.name}
                variants={staggerItem}
                whileHover={{ y: -8 }}
                className="relative group"
              >
                <Card className="rounded-3xl border-border/30 shadow-md hover:shadow-premium transition-all duration-500">
                  <CardContent className="pt-10 pb-8">
                    <div className="flex items-center gap-2 mb-8 text-gold-light">
                      {[1, 2, 3, 4, 5].map((star, starIdx) => (
                        <span
                          key={starIdx}
                          className={`h-4 w-4 ${starIdx < t.rating ? "text-gold" : "text-text-muted/30"}`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <p className="text-text-secondary mb-10 italic leading-relaxed text-sm md:text-base font-light">
                      "{t.content}"
                    </p>
                  </CardContent>
                  <CardFooter className="flex items-center gap-5 p-6 pt-0">
                    <div className="relative w-14 h-14 overflow-hidden rounded-full border border-border/50">
                      <Image
                        src={t.image}
                        alt={t.name}
                        fill
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-text-primary font-display">{t.name}</p>
                      <p className="text-xs text-text-muted uppercase tracking-wider font-medium">{t.role}</p>
                    </div>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(circle_at_50%_50%,_rgba(76,29,149,0.1)_0%_,transparent_70%)] pointer-events-none" />
        <motion.div
          variants={revealVariants}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-5xl px-6 relative z-10"
        >
          <div className="relative rounded-[3rem] p-8 md:p-16 text-center overflow-hidden border border-gold/20 bg-white shadow-premium">
            <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(ellipse_at_top,_rgba(180,83,9,0.1)_0%_,transparent_50%)] pointer-events-none" />
            <div className="relative z-10">
              <h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-8">Ready to begin?</h2>
              <p className="text-text-muted text-lg max-w-xl mx-auto mb-12 leading-relaxed">
                Let us capture your most precious moments with artistic excellence. Check availability for your event date.
              </p>
              <Button variant="brand" size="lg" asChild className="px-12 py-4 shadow-gold hover:shadow-gold/50">
                <Link href="/booking">
                  Check Availability <ArrowRight className="ml-3 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}


