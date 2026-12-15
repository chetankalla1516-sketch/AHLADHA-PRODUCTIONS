"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitted(true);
    setIsSubmitting(false);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md text-center p-8">
          <CardHeader className="pb-6">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <span className="text-green-600 text-2xl">✓</span>
            </div>
            <CardTitle className="text-2xl">Message Sent!</CardTitle>
            <p className="text-muted-foreground">Thank you for contacting us. We'll get back to you within 24 hours.</p>
          </CardHeader>
          <CardContent className="pt-0">
            <Button variant="brand" onClick={() => setIsSubmitted(false)} className="w-full mt-6">
              Send Another Message
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h1 className="font-display text-4xl font-bold text-text-primary mb-6">Contact Us</h1>
              <p className="text-text-secondary text-lg mb-8">
                Have questions about our services? Want to book your special day? Reach out to us through any of the channels below.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Phone className="h-5 w-5 text-brand-primary shrink-0" />
                  <div>
                    <h3 className="font-semibold text-text-primary">Phone</h3>
                    <a href="tel:+91XXXXXXXXXX" className="text-text-secondary hover:text-brand-primary transition-colors">
                      +91 XXXXX XXXXX
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="h-5 w-5 text-brand-primary shrink-0" />
                  <div>
                    <h3 className="font-semibold text-text-primary">Email</h3>
                    <a href="mailto:hello@ahladhaproductions.com" className="text-text-secondary hover:text-brand-primary transition-colors">
                      hello@ahladhaproductions.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="h-5 w-5 text-brand-primary shrink-0" />
                  <div>
                    <h3 className="font-semibold text-text-primary">Studio Location</h3>
                    <p className="text-text-secondary max-w-sm">Hyderabad, Telangana, India</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="h-5 w-5 text-brand-primary shrink-0" />
                  <div>
                    <h3 className="font-semibold text-text-primary">Working Hours</h3>
                    <p className="text-text-secondary">Mon - Sat: 10:00 AM - 7:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex gap-4">
                <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-brand-secondary text-white rounded-lg font-medium hover:scale-105 transition-transform">
                  <Send className="h-5 w-5" /> WhatsApp
                </a>
                <a href="https://instagram.com/ahladhaproductions" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 border border-border rounded-lg font-medium text-text-primary hover:bg-accent transition-colors">
                  <Send className="h-5 w-5" /> Instagram
                </a>
              </div>
            </div>

            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Send us a Message</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label>Full Name</Label>
                        <Input placeholder="John Doe" required />
                      </div>
                      <div>
                        <Label>Email Address</Label>
                        <Input type="email" placeholder="john@example.com" required />
                      </div>
                    </div>
                    <div>
                      <Label>Phone Number</Label>
                        <Input type="tel" placeholder="+91 XXXXX XXXXX" required />
                    </div>
                    <div>
                      <Label>Service of Interest</Label>
                        <select className="w-full p-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-brand-primary">
                          <option>Wedding Photography</option>
                          <option>Wedding Videography</option>
                          <option>Pre-Wedding Shoot</option>
                          <option>Corporate Photography</option>
                          <option>Product Photography</option>
                          <option>Other</option>
                        </select>
                    </div>
                    <div>
                      <Label>Message</Label>
                      <Textarea placeholder="Tell us about your event..." required />
                    </div>
                    <Button type="submit" variant="brand" disabled={isSubmitting} className="w-full">
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}