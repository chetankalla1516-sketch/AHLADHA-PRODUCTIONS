"use client";

import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  MapPin,
  Camera,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/packages", label: "Packages" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/booking", label: "Booking" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const socialLinks = [
  { href: "#", icon: <Camera className="h-5 w-5" />, label: "Instagram" },
  { href: "#", icon: <Phone className="h-5 w-5" />, label: "Phone" },
  { href: "#", icon: <Send className="h-5 w-5" />, label: "WhatsApp" },
];

const menuItemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.3 },
  }),
};

const mobileMenuVariants = {
  hidden: { opacity: 0, scale: 0.95, y: -10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.3 },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: -10,
    transition: { duration: 0.2 },
  },
};

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        exit={{ y: -100 }}
        transition={{ }}
        className={cn(
          "fixed top-0 z-50 w-full transition-all duration-400",
          isScrolled
            ? "bg-background/90 backdrop-blur-lg border-b border-border/30"
            : "bg-background/80 backdrop-blur-md"
        )}
      >
        <div className="w-full px-6 py-4">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-center justify-between">
              <Link href="/" className="flex items-center gap-2.5 group">
                <motion.div
                  whileHover={{ rotate: 3, scale: 1.1 }}
                  className="h-9 w-9 text-brand-primary transition-transform duration-300"
                >
                  <Camera />
                </motion.div>
                <span className="font-display text-xl font-bold tracking-tight text-text-primary group-hover:text-brand-primary transition-colors duration-300">
                  Ahladha Productions
                </span>
              </Link>

              <div className="hidden md:flex items-center gap-8">
                {navLinks.map((link) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.95 }}
                    className={cn(
                      "text-sm font-medium text-text-muted transition-colors duration-300",
                      pathname === link.href
                        ? "text-brand-primary"
                        : "hover:text-brand-primary"
                    )}
                  >
                    {link.label}
                  </motion.a>
                ))}
                <Button variant="outline" size="sm" asChild className="whitespace-nowrap">
                  <motion.a
                    href="/contact"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2"
                  >
                    <Phone className="h-4 w-4" /> Contact
                  </motion.a>
                </Button>
              </div>

              <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)}>
                  {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </Button>
                <Button variant="brand" size="sm" asChild className="px-4 py-2 whitespace-nowrap">
                  <motion.a
                    href="/booking"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Book Now
                  </motion.a>
                </Button>
              </div>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-y-0 right-0 z-50 w-full max-w-md transform bg-background shadow-premium"
            >
              <div className="flex items-center justify-between p-6 border-b border-border/30">
                <div className="flex items-center gap-2">
                  <Camera className="h-6 w-6 text-brand-primary" />
                  <span className="font-display text-lg font-bold">Ahladha Productions</span>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <div className="p-6 space-y-2">
                {navLinks.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    variants={menuItemVariants}
                    custom={idx}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "flex items-center justify-between px-4 py-3.5 text-sm font-medium rounded-xl transition-colors duration-300",
                      pathname === link.href
                        ? "bg-brand-primary/10 text-brand-primary"
                        : "text-text-muted hover:text-brand-primary hover:bg-accent/5"
                    )}
                  >
                    {link.label}
                  </motion.a>
                ))}
                <div className="pt-6 border-t border-border/30">
                  <p className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-4">
                    Follow Us
                  </p>
                  <div className="flex gap-4">
                    {socialLinks.map((social, idx) => (
                      <motion.a
                        key={idx}
                        href={social.href}
                        whileHover={{ y: -1, scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="text-text-muted hover:text-brand-primary transition-colors duration-300"
                      >
                        {social.icon}
                      </motion.a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Floating WhatsApp Button */}
      <motion.div
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <a
          href="https://wa.me/91XXXXXXXXXX"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-secondary text-white shadow-lg hover:shadow-brand-secondary/40 transition-all duration-300"
        >
          <Send className="h-6 w-6" />
        </a>
      </motion.div>
    </>
  );
}
