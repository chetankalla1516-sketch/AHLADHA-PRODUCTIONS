"use client";

import { motion } from "framer-motion";
import * as React from "react";
import Link from "next/link";
import { Phone, MapPin, Mail, Camera, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const footerLinks = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Packages", href: "/packages" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Booking", href: "/booking" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms and Conditions", href: "/terms" },
    { label: "FAQ", href: "/faq" },
  ],
  support: [
    { label: "Contact Us", href: "/contact" },
    { label: "Blog", href: "/blog" },
    { label: "Testimonials", href: "/testimonials" },
  ],
};

const footerItemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.05, duration: 0.3, },
  }),
};

const socialIconVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.3, },
  }),
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="border-t border-border bg-background"
    >
      <div className="mx-auto max-w-7xl px-6 py-12">
        <motion.div
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12"
        >
          <motion.div
            variants={footerItemVariants}
            custom={0}
            className="col-span-1 md:col-span-1"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 mb-6"
            >
              <Camera className="h-8 w-8 text-brand-primary" />
              <span className="font-display text-xl font-bold tracking-tight">
                Ahladha Productions
              </span>
            </motion.div>
            <p className="text-sm text-muted-foreground mb-6 max-w-xs">
              Premium photography and videography services capturing your most precious moments with artistic excellence.
            </p>
            <div className="flex gap-4">
              {[1, 2, 3, 4].map((i) => (
                <motion.a
                  key={i}
                  variants={socialIconVariants}
                  custom={i}
                  href="#"
                  whileHover={{ y: -2, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-muted-foreground hover:text-brand-primary transition-colors"
                >
                  <Send className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={footerItemVariants}
            custom={1}
          >
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-6">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link, i) => (
                <motion.li
                  key={link.href}
                  variants={footerItemVariants}
                  custom={i + 5}
                >
                  <motion.a
                    href={link.href}
                    whileHover={{ x: -2 }}
                    className="text-sm text-muted-foreground hover:text-brand-primary transition-colors"
                  >
                    {link.label}
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            variants={footerItemVariants}
            custom={2}
          >
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-6">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link, i) => (
                <motion.li
                  key={link.href}
                  variants={footerItemVariants}
                  custom={i + 10}
                >
                  <motion.a
                    href={link.href}
                    whileHover={{ x: -2 }}
                    className="text-sm text-muted-foreground hover:text-brand-primary transition-colors"
                  >
                    {link.label}
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            variants={footerItemVariants}
            custom={3}
          >
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-6">Contact</h3>
            <ul className="space-y-4">
              <motion.li
                key="phone"
                whileHover={{ x: -2 }}
                className="flex items-start gap-3"
              >
                <Phone className="h-4 w-4 text-muted-foreground shrink-0" />
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <a href="tel:+91XXXXXXXXXX" className="text-sm font-medium hover:text-brand-primary transition-colors">
                    +91 XXXXX XXXXX
                  </a>
                </div>
              </motion.li>
              <motion.li
                key="email"
                whileHover={{ x: -2 }}
                className="flex items-start gap-3"
              >
                <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <a href="mailto:hello@ahladhaproductions.com" className="text-sm font-medium hover:text-brand-primary transition-colors">
                    hello@ahladhaproductions.com
                  </a>
                </div>
              </motion.li>
              <motion.li
                key="location"
                whileHover={{ x: -2 }}
                className="flex items-start gap-3"
              >
                <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="text-sm font-medium max-w-xs">Hyderabad, Telangana, India</p>
                </div>
              </motion.li>
            </ul>
          </motion.div>
        </motion.div>

        <motion.div
          variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
          initial="hidden"
          animate="visible"
          className="border-t border-border pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {year} Ahladha Productions. All rights reserved.
            </p>
            <div className="flex gap-6">
              <motion.a href="/privacy" whileHover={{ x: -2 }} className="text-sm text-muted-foreground hover:text-brand-primary">
                Privacy Policy
              </motion.a>
              <motion.a href="/terms" whileHover={{ x: -2 }} className="text-sm text-muted-foreground hover:text-brand-primary">
                Terms and Conditions
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
}

