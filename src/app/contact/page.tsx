"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const fadeInUp = {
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

const cardHover = {
  rest: { scale: 1, boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)" },
  hover: { scale: 1.02, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" },
};

const contactItems = [
  {
    icon: <Phone className="h-5 w-5 text-brand-primary shrink-0" />,
    title: "Phone",
    value: "+91 XXXXX XXXXX",
    href: "tel:+91XXXXXXXXXX",
  },
  {
    icon: <Mail className="h-5 w-5 text-brand-primary shrink-0" />,
    title: "Email",
    value: "hello@ahladhaproductions.com",
    href: "mailto:hello@ahladhaproductions.com",
  },
  {
    icon: <MapPin className="h-5 w-5 text-brand-primary shrink-0" />,
    title: "Studio Location",
    value: "Hyderabad, Telangana, India",
    href: "#",
  },
  {
    icon: <Clock className="h-5 w-5 text-brand-primary shrink-0" />,
    title: "Working Hours",
    value: "Mon - Sat: 10:00 AM - 7:00 PM",
    href: "#",
  },
];

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/notifications/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: "hello@ahladhaproductions.com",
          subject: `New Contact Form Submission from ${formData.name}`,
          text: `
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Service of Interest: ${formData.service || "Not specified"}
Message: ${formData.message}
          `,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to send message");
      }

      setIsSubmitted(true);
    } catch (err) {
      console.error(err);
      alert("Failed to send message. Please try again or email us directly at hello@ahladhaproductions.com");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen bg-background flex items-center justify-center"
      >
        <motion.div
          variants={{ hidden: { scale: 0.9, opacity: 0 }, visible: { scale: 1, opacity: 1 } }}
          initial="hidden"
          animate="visible"
          className="w-full max-w-md text-center p-8"
        >
          <Card className="w-full p-8">
            <CardHeader className="pb-6">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4"
              >
                <span className="text-green-600 text-2xl">✓</span>
              </motion.div>
              <CardTitle className="text-2xl">Message Sent!</CardTitle>
              <p className="text-muted-foreground">Thank you for contacting us. We'll get back to you within 24 hours.</p>
            </CardHeader>
            <CardContent className="pt-0">
              <Button variant="brand" onClick={() => setIsSubmitted(false)} className="w-full mt-6">
                Send Another Message
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="grid lg:grid-cols-2 gap-12"
          >
            <motion.div
              variants={staggerItem}
              initial="hidden"
              animate="visible"
            >
              <h1 className="font-display text-4xl font-bold text-text-primary mb-6">Contact Us</h1>
              <p className="text-text-secondary text-lg mb-8">
                Have questions about our services? Want to book your special day? Reach out to us through any of the channels below.
              </p>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="space-y-6"
              >
                {contactItems.map((item, i) => (
                  <motion.div
                    key={item.title}
                    variants={staggerItem}
                    whileHover={cardHover.hover}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border transition-colors hover:border-brand-primary/50"
                  >
                    {item.icon}
                    <div>
                      <h3 className="font-semibold text-text-primary">{item.title}</h3>
                      <a
                        href={item.href}
                        className="text-text-secondary hover:text-brand-primary transition-colors"
                      >
                        {item.value}
                      </a>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <div className="mt-8 flex gap-4">
                <motion.a
                  href="https://wa.me/91XXXXXXXXXX"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, rotate: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-6 py-3 bg-brand-secondary text-white rounded-lg font-medium hover:shadow-brand-secondary/50 transition-all"
                >
                  <Send className="h-5 w-5" /> WhatsApp
                </motion.a>
                <motion.a
                  href="https://instagram.com/ahladhaproductions"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, rotate: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-6 py-3 border border-border rounded-lg font-medium text-text-primary hover:bg-accent transition-all"
                >
                  <Send className="h-5 w-5" /> Instagram
                </motion.a>
              </div>
            </motion.div>

            <motion.div
              variants={staggerItem}
              initial="hidden"
              animate="visible"
              whileHover={cardHover.hover}
              whileTap={{ scale: 0.98 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Send us a Message</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label>Full Name</Label>
                        <Input
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <Label>Email Address</Label>
                        <Input
                          required
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>
                    <div>
                      <Label>Phone Number</Label>
                      <Input
                        required
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                    <div>
                      <Label>Service of Interest</Label>
                      <select
                        required
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full p-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-brand-primary"
                      >
                        <option value="">Select a service</option>
                        <option value="Wedding Photography">Wedding Photography</option>
                        <option value="Wedding Videography">Wedding Videography</option>
                        <option value="Pre-Wedding Shoot">Pre-Wedding Shoot</option>
                        <option value="Corporate Photography">Corporate Photography</option>
                        <option value="Product Photography">Product Photography</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <Label>Message</Label>
                      <Textarea
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about your event..."
                      />
                    </div>
                    <Button type="submit" variant="brand" disabled={isSubmitting} className="w-full">
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
