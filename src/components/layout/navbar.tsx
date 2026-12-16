"use client";

import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Camera, Send, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";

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
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Skip to main content link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand-primary focus:text-white focus:rounded focus:shadow-glow"
      >
        Skip to main content
      </a>

      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        exit={{ y: -100 }}
        transition={{ }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 glass-panel-nav transition-all duration-400",
          isScrolled ? "shadow-glow" : ""
        )}
        aria-label="Main navigation"
      >
        <div className="container-premium relative z-20">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-2 group" aria-label="Ahladha Productions home">
              <div className="w-8 h-8 rounded-lg bg-brand-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Camera className="h-4 w-4 text-white" />
              </div>
              <span className="font-display text-xl font-bold tracking-tight">
                Ahladha<span className="text-brand-primary">Productions</span>
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={cn(
                    "text-sm font-medium text-text-secondary transition-colors duration-300",
                    pathname === link.href ? "text-brand-primary" : "hover:text-white"
                  )}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm" asChild className="px-4 py-2 border-white/20 text-white hover:text-white hover:border-white/60" aria-label="Contact us">
                <motion.a
                  href="/contact"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2"
                >
                  <Phone className="h-4 w-4" /> Contact
                </motion.a>
              </Button>
              <Button variant="brand" size="sm" asChild className="px-6 py-2.5 shadow-glow hover:shadow-brand/60" aria-label="Book now">
                <motion.a
                  href="/booking"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Book Now
                </motion.a>
              </Button>
              <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)} aria-label="Open navigation menu" aria-expanded={isOpen}>
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label="Toggle dark mode"
              >
                {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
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
              className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm"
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
              className="fixed inset-y-0 right-0 z-50 w-full max-w-md transform bg-card shadow-card-hover"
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
              <div className="p-6 space-y-3">
                {navLinks.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    variants={menuItemVariants}
                    custom={idx}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between px-4 py-4 text-sm font-medium rounded-2xl transition-colors duration-300",
                      pathname === link.href
                        ? "bg-brand-primary/10 text-brand-primary"
                        : "text-text-secondary hover:text-white hover:bg-card/50"
                    )}
                  >
                    {link.label}
                  </motion.a>
                ))}
                <div className="pt-6 border-t border-border/30">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-text-muted mb-4">
                    Follow Us
                  </p>
                  <div className="flex gap-4">
                    {socialLinks.map((social, idx) => (
                      <motion.a
                        key={idx}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -1, scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="text-text-secondary hover:text-brand-primary transition-colors duration-300"
                        aria-label={`Follow us on ${social.label}`}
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
    </>
  );
}
