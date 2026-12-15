"use client";

import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import {
  Menu,
  X,
  Phone,
  MapPin,
  Clock,
  Camera,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/packages", label: "Packages" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/booking", label: "Booking" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const socialLinks = [
  { href: "#", icon: <Send className="h-5 w-5" />, label: "Instagram" },
  { href: "#", icon: <Phone className="h-5 w-5" />, label: "Phone" },
  { href: "#", icon: <Send className="h-5 w-5" />, label: "WhatsApp" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  if (typeof window !== "undefined") {
    window.onscroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
  }

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 z-50 w-full transition-all duration-300",
          isScrolled
            ? "bg-background/90 backdrop-blur-md border-b border-border"
            : "bg-transparent"
        )}
      >
        <div className="w-full px-6 py-4">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-center justify-between">
              <Link href="/" className="flex items-center gap-2">
                <Camera className="h-8 w-8 text-brand-primary" />
                <span className="font-display text-xl font-bold tracking-tight">
                  Ahladha Productions
                </span>
              </Link>

              <div className="hidden md:flex items-center gap-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "text-sm font-medium transition-colors hover:text-brand-primary",
                      pathname === link.href ? "text-brand-primary" : ""
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                <Button variant="outline" size="sm" asChild>
                  <Link href="/contact" className="flex items-center gap-2">
                    <Phone className="h-4 w-4" /> Contact
                  </Link>
                </Button>
              </div>

              <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)}>
                  {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </Button>
                <Button variant="brand" size="sm" asChild>
                  <Link href="/booking">
                    Book Now
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {isOpen && (
          <div className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
        )}
        <div
          className={cn(
            "fixed inset-y-0 right-0 z-50 w-full max-w-md transform transition-transform duration-300 bg-background shadow-2xl",
            isOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div className="flex items-center gap-2">
              <Camera className="h-6 w-6 text-brand-primary" />
              <span className="font-display text-lg font-bold">Ahladha Productions</span>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
              <X className="h-5 w-5" />
            </Button>
          </div>
          <div className="p-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between px-3 py-3 text-sm font-medium rounded-lg transition-colors hover:bg-accent"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-6 border-t border-border">
              <p className="text-xs text-muted-foreground mb-4">Follow Us</p>
              <div className="flex gap-4">
                {socialLinks.map((social, idx) => (
                  <a key={idx} href={social.href} className="text-muted-foreground hover:text-brand-primary transition-colors">
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <a
          href="https://wa.me/91XXXXXXXXXX"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-secondary text-white shadow-lg hover:scale-105 transition-transform"
        >
          <Send className="h-6 w-6" />
        </a>
      </div>
    </>
  );
}

