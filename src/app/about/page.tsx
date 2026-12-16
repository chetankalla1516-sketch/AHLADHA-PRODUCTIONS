"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Camera, Play, Clock, MapPin, Users, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stats = [
  { value: "10+", label: "Years of Experience" },
  { value: "500+", label: "Events Captured" },
  { value: "200+", label: "Happy Clients" },
  { value: "50+", label: "Awards & Recognition" },
];

const team = [
  {
    name: "Ahladha Reddy",
    role: "Lead Photographer",
    bio: "Specializing in wedding and candid photography with 10+ years of experience.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80",
  },
  {
    name: "Sneha Rao",
    role: "Lead Videographer",
    bio: "Creating cinematic wedding films that tell your unique love story.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80",
  },
  {
    name: "Karthik Mehta",
    role: "Editor & Colorist",
    bio: "Expert in photo editing and color grading for a premium finish.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80",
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

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative h-[60vh] w-full overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516035069371-29a1b2440342?w=1920&q=80')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-transparent" />
        <div className="relative z-10 flex h-full items-center justify-center px-6">
          <motion.h1
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="font-display text-5xl md:text-6xl font-bold text-white text-center"
          >
            About Us
          </motion.h1>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="grid lg:grid-cols-2 gap-16 items-center"
          >
            <motion.div
              variants={staggerItem}
              initial="hidden"
              animate="visible"
            >
              <h2 className="font-display text-3xl font-bold text-text-primary mb-6">Our Story</h2>
              <p className="text-text-secondary text-lg leading-relaxed mb-6">
                Ahladha Productions was founded with a simple vision: to capture life's most precious moments with
                artistic excellence and genuine emotion. Based in Hyderabad, Telangana, we specialize in wedding
                photography, pre-wedding shoots, corporate photography, and videography.
              </p>
              <p className="text-text-secondary text-lg leading-relaxed mb-8">
                Every wedding, every event, every portrait tells a story. Our team of passionate photographers and
                videographers is dedicated to preserving those stories in the most beautiful way possible.
              </p>
              <Button asChild>
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </motion.div>
            <motion.div
              variants={staggerItem}
              initial="hidden"
              animate="visible"
              whileHover={cardHover.hover}
              whileTap={{ scale: 0.98 }}
              className="relative"
            >
              <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl border border-border">
                <Image
                  src="https://images.unsplash.com/photo-1519741497674-611481863152?w=800&q=80"
                  alt="Our Team"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  priority
                  width={800}
                  height={400}
                />
              </div>
            </motion.div>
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
            <h2 className="font-display text-3xl font-bold mb-4">By the Numbers</h2>
          </motion.div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-4 gap-8 text-center"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={staggerItem}
                whileHover={cardHover.hover}
                whileTap={{ scale: 0.98 }}
                className="p-6"
              >
                <div className="text-4xl font-bold text-brand-primary mb-2">{stat.value}</div>
                <div className="text-brand-light text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="mb-12"
          >
            <h2 className="font-display text-3xl font-bold text-text-primary mb-12 text-center">Meet Our Team</h2>
          </motion.div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-3 gap-8"
          >
            {team.map((member) => (
              <motion.div
                key={member.name}
                variants={staggerItem}
                whileHover={cardHover.hover}
                whileTap={{ scale: 0.98 }}
              >
                <Card className="hover:border-brand-primary/50 transition-all">
                  <div className="relative h-48 overflow-hidden rounded-lg mb-4 group">
                    <Image
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      priority
                      width={300}
                      height={300}
                    />
                  </div>
                  <CardHeader className="pb-4">
                    <CardTitle className="text-xl">{member.name}</CardTitle>
                    <p className="text-sm text-brand-primary font-medium">{member.role}</p>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-text-secondary text-sm">{member.bio}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}

