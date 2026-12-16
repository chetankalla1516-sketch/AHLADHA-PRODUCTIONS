"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Camera, Play, Sparkles, Heart, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const services = [
  {
    title: "Wedding Photography",
    description: "Capturing every emotion of your big day",
    image: "https://images.unsplash.com/photo-1519741497674-611481863152?w=800&q=80",
    category: "Wedding",
  },
  {
    title: "Pre-Wedding Shoot",
    description: "Your love story, beautifully told",
    image: "https://images.unsplash.com/photo-1530434878728-9e67165b871a?w=800&q=80",
    category: "Pre-Wedding",
  },
  {
    title: "Wedding Videography",
    description: "Cinematic films you'll cherish forever",
    image: "https://images.unsplash.com/photo-1533746134030-15dc611c6046?w=800&q=80",
    category: "Videography",
  },
  {
    title: "Corporate Photography",
    description: "Professional images for your brand",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80",
    category: "Corporate",
  },
];

const testimonials = [
  {
    name: "Priya & Rajesh",
    role: "Wedding Couple",
    content:
      "Ahladha Productions captured our wedding day perfectly. Every moment was beautifully documented. Highly recommended!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    name: "Sneha Reddy",
    role: "Corporate Client",
    content:
      "Professional team with exceptional attention to detail. Our corporate event photography turned out amazing.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
  },
  {
    name: "Karthik & Anjali",
    role: "Pre-Wedding Couple",
    content:
      "The pre-wedding shoot was an incredible experience. The team made us feel so comfortable in front of the camera.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
];

const packages = [
  {
    name: "Basic",
    price: "₹25,000",
    description: "Perfect for small events",
    features: ["4 hours coverage", "50 edited photos", "Online gallery", "Basic editing"],
    featured: false,
  },
  {
    name: "Standard",
    price: "₹45,000",
    description: "Most popular choice",
    features: ["8 hours coverage", "150 edited photos", "Online gallery", "Advanced editing", "2 photographers"],
    featured: true,
  },
  {
    name: "Premium",
    price: "₹75,000",
    description: "Complete wedding experience",
    features: ["12 hours coverage", "300 edited photos", "Premium album", "Cinematic video", "Drone coverage", "3 photographers"],
    featured: false,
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

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-text-primary">
      {/* Hero Section */}
      <section className="relative h-[90vh] w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-dark via-black to-black opacity-80" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516035069371-29a1b2440342?w=1920&q=80')] bg-cover bg-center" />
        </div>

        <div className="relative z-10 px-6 text-center max-w-4xl mx-auto">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-light text-brand-primary text-sm font-medium mb-6"
          >
            <Sparkles className="h-4 w-4" />
            Premium Photography & Videography
          </motion.div>
          <motion.h1
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="font-display text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
          >
            Capturing Moments,<br />
            Creating Memories
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto"
          >
            Ahladha Productions - Your trusted partner for wedding photography, pre-wedding shoots, corporate events, and more in Hyderabad.
          </motion.p>
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button variant="brand" size="lg" asChild>
              <Link href="/booking">
                Book Your Session <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/packages">
                View Packages
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-4">Our Services</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              From weddings to corporate events, we capture every moment with precision and artistry.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {services.map((service) => (
              <motion.div
                key={service.title}
                variants={staggerItem}
                whileHover={cardHover.hover}
                whileTap={{ scale: 0.98 }}
              >
                <Card className="group hover:border-brand-primary/50 transition-all duration-300">
                  <div className="relative h-48 overflow-hidden rounded-lg">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge variant="brand">{service.category}</Badge>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle>{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Link
                      href={`/services/${service.title.toLowerCase().replace(/\s+/g, "-")}`}
                      className="flex items-center gap-2 text-sm font-medium text-brand-primary hover:text-brand-dark transition-colors"
                    >
                      Learn more <ArrowRight className="h-4 w-4" />
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Packages Preview */}
      <section className="py-20 bg-brand-dark text-white">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Our Packages</h2>
            <p className="text-brand-light max-w-2xl mx-auto">
              Choose from our carefully designed packages or get a custom quotation.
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
                key={pkg.name}
                variants={staggerItem}
                whileHover={cardHover.hover}
                whileTap={{ scale: 0.98 }}
              >
                <Card className={`bg-white/5 border-white/10 ${pkg.featured ? "border-brand-primary" : ""}`}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>{pkg.name}</CardTitle>
                      {pkg.featured && (
                        <Badge variant="brand" className="text-xs">Popular</Badge>
                      )}
                    </div>
                    <CardDescription>{pkg.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="mb-6">
                      <span className="text-4xl font-bold">{pkg.price}</span>
                    </div>
                    <ul className="space-y-3 text-brand-light/90 text-sm">
                      {pkg.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <Heart className="h-4 w-4 text-brand-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full" asChild>
                      <Link href="/packages">Select Package</Link>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-4">What Our Clients Say</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Hear from couples and clients who trusted us with their special moments.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-3 gap-8"
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                variants={staggerItem}
                whileHover={cardHover.hover}
                whileTap={{ scale: 0.98 }}
              >
                <Card className="hover:border-brand-primary/50 transition-all">
                  <CardContent>
                    <div className="flex items-center gap-2 mb-4">
                      {[1, 2, 3, 4, 5].map((star, idx) => (
                        <span
                          key={idx}
                          className={`h-4 w-4 ${idx < t.rating ? "text-warning" : "text-muted-foreground"}`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <p className="text-text-secondary mb-6 italic">"{t.content}"</p>
                  </CardContent>
                  <CardFooter className="flex items-center gap-3">
                    <Image
                      src={t.image}
                      alt={t.name}
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-full object-cover"
                      priority
                    />
                    <div>
                      <p className="text-sm font-semibold text-text-primary">{t.name}</p>
                      <p className="text-xs text-text-muted">{t.role}</p>
                    </div>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-7xl px-6"
        >
          <div className="bg-gradient-to-r from-brand-primary to-brand-secondary rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://images.unsplash.com/photo-1516035069371-29a1b2440342?w=1920&q=80')] bg-cover bg-center group-hover:scale-110 transition-transform duration-1000" />
            <div className="relative z-10">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">Ready to book your special day?</h2>
              <p className="text-brand-light/90 mb-8 max-w-xl mx-auto">
                Check availability and get a custom quotation for your event.
              </p>
              <Button variant="brand" size="lg" asChild>
                <Link href="/booking">
                  Check Availability <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

