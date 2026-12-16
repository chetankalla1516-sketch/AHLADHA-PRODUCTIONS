"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, User, Tag, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const posts = [
  {
    id: "1",
    title: "10 Wedding Photography Ideas for Your Big Day",
    excerpt: "Discover creative wedding photography ideas that will make your special day unforgettable.",
    coverImage: "https://images.unsplash.com/photo-1519741497674-611481863152?w=600&q=80",
    category: "Wedding",
    author: "Ahladha Team",
    date: "December 15, 2024",
    readTime: "5 min read",
    slug: "wedding-photography-ideas",
  },
  {
    id: "2",
    title: "Best Pre-Wedding Shoot Locations in Hyderabad",
    excerpt: "Top locations in Hyderabad for your pre-wedding photoshoot, from historic monuments to scenic spots.",
    coverImage: "https://images.unsplash.com/photo-1530434878728-9e67165b871a?w=600&q=80",
    category: "Pre-Wedding",
    author: "Ahladha Team",
    date: "December 10, 2024",
    readTime: "6 min read",
    slug: "pre-wedding-locations-hyderabad",
  },
  {
    id: "3",
    title: "How to Choose the Right Wedding Photography Package",
    excerpt: "A comprehensive guide to selecting the perfect photography package for your wedding budget and needs.",
    coverImage: "https://images.unsplash.com/photo-1517839377742-754709752e33?w=600&q=80",
    category: "Planning",
    author: "Ahladha Team",
    date: "December 5, 2024",
    readTime: "4 min read",
    slug: "choose-wedding-photography-package",
  },
  {
    id: "4",
    title: "Event Photography: Capturing Corporate Moments",
    excerpt: "Tips for successful corporate event photography and what to look for in a professional photographer.",
    coverImage: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&q=80",
    category: "Corporate",
    author: "Ahladha Team",
    date: "November 28, 2024",
    readTime: "5 min read",
    slug: "event-photography-corporate",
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

export default function BlogPage() {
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
            <h1 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">Our Blog</h1>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              Photography tips, wedding planning advice, and behind-the-scenes stories from Ahladha Productions.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-3 gap-8"
          >
            {posts.map((post) => (
              <motion.div
                key={post.id}
                variants={staggerItem}
                whileHover={cardHover.hover}
                whileTap={{ scale: 0.98 }}
              >
                <Card className="hover:border-brand-primary/50 transition-all">
                  <div className="relative h-48 overflow-hidden rounded-lg mb-4 group">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      priority
                      width={600}
                      height={400}
                    />
                    <Badge variant="brand" className="absolute top-3 left-3">
                      {post.category}
                    </Badge>
                  </div>
                  <CardHeader className="pb-0">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                      <Calendar className="h-3 w-3" />
                      <span>{post.date}</span>
                      <span className="mx-1">•</span>
                      <User className="h-3 w-3" />
                      <span>{post.author}</span>
                      <span className="mx-1">•</span>
                      <Tag className="h-3 w-3" />
                      <span>{post.readTime}</span>
                    </div>
                    <CardTitle className="text-xl">{post.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-text-secondary text-sm mb-6">{post.excerpt}</p>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="flex items-center gap-2 text-sm font-medium text-brand-primary hover:text-brand-dark transition-colors"
                    >
                      Read more <ArrowRight className="h-3 w-3" />
                    </Link>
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

