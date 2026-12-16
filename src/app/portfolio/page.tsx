"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Camera, Filter, Search, Users, Video } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const categories = [
  { value: "all", label: "All" },
  { value: "wedding", label: "Wedding" },
  { value: "pre-wedding", label: "Pre-Wedding" },
  { value: "corporate", label: "Corporate" },
  { value: "birthday", label: "Birthday" },
  { value: "maternity", label: "Maternity" },
  { value: "traditional", label: "Traditional" },
];

const projects = [
  {
    id: "1",
    title: "Royal Wedding at Taj Falaknuma",
    category: "wedding",
    image: "https://images.unsplash.com/photo-1519741497674-611481863152?w=600&q=80",
    client: "Priya & Rajesh",
    date: "December 2024",
  },
  {
    id: "2",
    title: "Pre-Wedding at Ramoji Film City",
    category: "pre-wedding",
    image: "https://images.unsplash.com/photo-1530434878728-9e67165b871a?w=600&q=80",
    client: "Sneha & Karthik",
    date: "November 2024",
  },
  {
    id: "3",
    title: "Corporate Event - Tech Conference",
    category: "corporate",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&q=80",
    client: "TechCorp India",
    date: "October 2024",
  },
  {
    id: "4",
    title: "Traditional Wedding Ceremony",
    category: "traditional",
    image: "https://images.unsplash.com/photo-1517839377742-754709752e33?w=600&q=80",
    client: "Anjali & Ravi",
    date: "September 2024",
  },
  {
    id: "5",
    title: "Maternity Shoot",
    category: "maternity",
    image: "https://images.unsplash.com/photo-1527748382441-4d60e2c8c889?w=600&q=80",
    client: "Meera Reddy",
    date: "August 2024",
  },
  {
    id: "6",
    title: "Birthday Celebration",
    category: "birthday",
    image: "https://images.unsplash.com/photo-1534586764774-d5d582998c45?w=600&q=80",
    client: "Aarav's 1st Birthday",
    date: "July 2024",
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
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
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

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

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
            <h1 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">Our Portfolio</h1>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              A curated collection of our finest work across weddings, events, and portraits.
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap justify-center gap-2 mb-12"
          >
            {categories.map((cat) => (
              <motion.button
                key={cat.value}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(cat.value)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
                  activeCategory === cat.value
                    ? "bg-brand-primary text-white"
                    : "border border-input bg-background text-text-primary hover:bg-accent"
                )}
              >
                {cat.label}
              </motion.button>
            ))}
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={staggerItem}
                whileHover={cardHover.hover}
                whileTap={{ scale: 0.98 }}
                className="group relative overflow-hidden rounded-xl cursor-pointer"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  priority
                  width={600}
                  height={400}
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center">
                  <div className="text-center">
                    <h3 className="text-white font-bold text-lg mb-2">{project.title}</h3>
                    <p className="text-brand-light text-sm">{project.client}</p>
                    <Badge variant="brand" className="mt-3">
                      {project.category}
                    </Badge>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}

