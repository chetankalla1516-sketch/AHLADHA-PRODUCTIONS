"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Camera, Calendar, MapPin, Clock, Phone, Mail, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";

const services = [
  { value: "wedding-photography", label: "Wedding Photography" },
  { value: "wedding-videography", label: "Wedding Videography" },
  { value: "pre-wedding", label: "Pre-Wedding Photography" },
  { value: "birthday", label: "Birthday Photography" },
  { value: "corporate", label: "Corporate Photography" },
  { value: "product", label: "Product Photography" },
  { value: "half-saree", label: "Half-Saree Photography" },
  { value: "maternity", label: "Maternity Photography" },
  { value: "traditional", label: "Traditional Photography" },
  { value: "candid", label: "Candid Photography" },
  { value: "drone", label: "Drone Photography" },
  { value: "event", label: "Event Photography" },
];

const packages = [
  { value: "basic", label: "Basic - ₹25,000" },
  { value: "standard", label: "Standard - ₹45,000" },
  { value: "premium", label: "Premium - ₹75,000" },
  { value: "ultimate", label: "Ultimate - ₹1,20,000" },
  { value: "custom", label: "Custom Quotation" },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const cardHover = {
  rest: { scale: 1 },
  hover: { scale: 1.01 },
};

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formData, setFormData] = useState({
    service: "",
    package: "",
    eventDate: "",
    eventTime: "",
    eventLocation: "",
    eventDetails: "",
    customerName: "",
    customerEmail: "",
    customerPhone: "",
  });

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  const stepVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.customerName || !formData.customerEmail || !formData.customerPhone || !formData.service || !formData.package) {
      alert("Please fill in all required fields.");
      return;
    }

    setSubmitting(true);
    try {
      const supabase = createBrowserSupabaseClient();

      // Get or create customer
      const { data: authUser } = await supabase.auth.getUser();
      let customerId = null;

      if (authUser?.user) {
        const { data: customer } = await (supabase as any)
          .from("customers")
          .select("id")
          .eq("user_id", authUser.user.id)
          .maybeSingle();
        customerId = customer?.id || null;
      }

      if (!customerId) {
        const { data: newCustomer, error: custError } = await (supabase as any)
          .from("customers")
          .insert({
            name: formData.customerName,
            email: formData.customerEmail,
            phone: formData.customerPhone,
            user_id: authUser?.user?.id || null,
          })
          .select("id")
          .single();
        if (custError) throw custError;
        customerId = newCustomer.id;
      }

      // Create booking
      const { error: bookingError } = await (supabase as any).from("bookings").insert({
        customer_id: customerId,
        service_id: null,
        package_id: null,
        event_date: formData.eventDate || null,
        event_time: formData.eventTime || null,
        event_location: formData.eventLocation || null,
        event_details: formData.eventDetails || null,
        status: "enquiry",
        payment_status: "pending",
        advance_amount: 0,
        total_amount: 0,
        remaining_balance: 0,
      });

      if (bookingError) throw bookingError;

      setSubmitting(false);
      setSubmitSuccess(true);
    } catch (err) {
      setSubmitting(false);
      alert("Failed to submit enquiry. Please try again.");
      console.error(err);
    }
  };

  if (submitSuccess) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center px-6"
        >
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6">
            <Check className="h-8 w-8 text-emerald-500" />
          </div>
          <h1 className="font-display text-3xl font-bold text-text-primary mb-4">Enquiry Submitted!</h1>
          <p className="text-text-secondary mb-8 max-w-sm mx-auto">
            Thank you for your booking enquiry. We'll review your details and get back to you shortly with availability and pricing.
          </p>
          <Button variant="brand" onClick={() => { setSubmitSuccess(false); setStep(1); setFormData({ service: "", package: "", eventDate: "", eventTime: "", eventLocation: "", eventDetails: "", customerName: "", customerEmail: "", customerPhone: "" }); }} className="w-auto">
            Submit Another <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </motion.div>
      </div>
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
            className="text-center mb-16"
          >
            <h1 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">Book Your Session</h1>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              Tell us about your event and we'll get back to you with availability and pricing.
            </p>
          </motion.div>

          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSubmit}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  variants={stepVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.3 }}
                >
                  {step === 1 && (
                    <Card className="animate-fade-in">
                      <CardHeader>
                        <CardTitle>Step 1: Select Service & Package</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div>
                          <Label>Service</Label>
                          <Select
                            required
                            value={formData.service}
                            onValueChange={(value) => setFormData({ ...formData, service: value })}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select a service" />
                            </SelectTrigger>
                            <SelectContent className="z-50 bg-card border border-border/50 p-2 shadow-card-hover">
                              {services.map((s) => (
                                <SelectItem key={s.value} value={s.value}>
                                  {s.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label>Package</Label>
                          <Select
                            required
                            value={formData.package}
                            onValueChange={(value) => setFormData({ ...formData, package: value })}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select a package" />
                            </SelectTrigger>
                            <SelectContent className="z-50 bg-card border border-border/50 p-2 shadow-card-hover">
                              {packages.map((p) => (
                                <SelectItem key={p.value} value={p.value}>
                                  {p.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button type="button" onClick={nextStep} className="w-full" disabled={submitting}>
                          Continue <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </CardFooter>
                    </Card>
                  )}

                  {step === 2 && (
                    <Card className="animate-slide-up">
                      <CardHeader>
                        <CardTitle>Step 2: Event Details</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <Label>Event Date</Label>
                            <Input
                              required
                              type="date"
                              value={formData.eventDate}
                              onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                              min={new Date().toISOString().split("T")[0]}
                            />
                          </div>
                          <div>
                            <Label>Event Time</Label>
                            <Input
                              required
                              type="time"
                              value={formData.eventTime}
                              onChange={(e) => setFormData({ ...formData, eventTime: e.target.value })}
                            />
                          </div>
                        </div>
                        <div>
                          <Label>Event Location</Label>
                          <Input
                            required
                            placeholder="Venue name, city, address"
                            value={formData.eventLocation}
                            onChange={(e) => setFormData({ ...formData, eventLocation: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label>Event Details</Label>
                          <Textarea
                            placeholder="Any special requirements or details about your event"
                            value={formData.eventDetails}
                            onChange={(e) => setFormData({ ...formData, eventDetails: e.target.value })}
                          />
                        </div>
                      </CardContent>
                      <CardFooter className="flex justify-between">
                        <Button variant="outline" type="button" onClick={prevStep}>
                          Back
                        </Button>
                        <Button type="button" onClick={nextStep} className="w-auto" disabled={submitting}>
                          Continue <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </CardFooter>
                    </Card>
                  )}

                  {step === 3 && (
                    <Card className="animate-slide-up">
                      <CardHeader>
                        <CardTitle>Step 3: Your Details</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <Label>Full Name</Label>
                            <Input
                              required
                              value={formData.customerName}
                              onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                            />
                          </div>
                          <div>
                            <Label>Email Address</Label>
                            <Input
                              required
                              type="email"
                              value={formData.customerEmail}
                              onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                            />
                          </div>
                        </div>
                        <div>
                          <Label>Phone Number</Label>
                          <Input
                            required
                            type="tel"
                            placeholder="+91 XXXXX XXXXX"
                            value={formData.customerPhone}
                            onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                          />
                        </div>
                      </CardContent>
                      <CardFooter className="flex justify-between">
                        <Button variant="outline" type="button" onClick={prevStep}>
                          Back
                        </Button>
                        <Button
                          variant="brand"
                          type="submit"
                          className="w-auto"
                          disabled={submitting}
                        >
                          {submitting ? "Submitting..." : "Submit Enquiry"}
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </CardFooter>
                    </Card>
                  )}
                </motion.div>
              </AnimatePresence>
            </form>
          </div>
        </div>
      </section>

      <section className="py-20 bg-brand-dark text-white">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 gap-12"
          >
            <div>
              <h2 className="font-display text-3xl font-bold mb-6">Frequently Asked Questions</h2>
              <div className="space-y-4">
                <motion.div
                  variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                  initial="hidden"
                  animate="visible"
                >
                  <h3 className="text-lg font-medium mb-2">How far in advance should I book?</h3>
                  <p className="text-brand-light/90 text-sm">
                    We recommend booking at least 3-6 months in advance for weddings, especially during peak season (October-March).
                  </p>
                </motion.div>
                <motion.div
                  variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                  initial="hidden"
                  animate="visible"
                >
                  <h3 className="text-lg font-medium mb-2">Do you travel outside Hyderabad?</h3>
                  <p className="text-brand-light/90 text-sm">
                    Yes, we travel for destination weddings and events. Travel and accommodation charges apply separately.
                  </p>
                </motion.div>
                <motion.div
                  variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                  initial="hidden"
                  animate="visible"
                >
                  <h3 className="text-lg font-medium mb-2">How long does it take to get edited photos?</h3>
                  <p className="text-brand-light/90 text-sm">
                    Basic editing: 2-3 weeks. Premium editing: 4-6 weeks. Rush delivery available on request.
                  </p>
                </motion.div>
              </div>
            </div>
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              whileHover={cardHover.hover}
              whileTap={{ scale: 0.98 }}
            >
              <Card className="bg-white/5 border-white/10">
                <CardHeader>
                  <CardTitle>Contact Us Directly</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-brand-primary shrink-0" />
                    <div>
                      <p className="text-sm text-brand-light/90">Phone</p>
                      <a href="tel:+91XXXXXXXXXX" className="text-sm font-medium hover:text-white transition-colors">
                        +91 XXXXX XXXXX
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-brand-primary shrink-0" />
                    <div>
                      <p className="text-sm text-brand-light/90">Email</p>
                      <a href="mailto:hello@ahladhaproductions.com" className="text-sm font-medium hover:text-white transition-colors">
                        hello@ahladhaproductions.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-brand-primary shrink-0" />
                    <div>
                      <p className="text-sm text-brand-light/90">Studio</p>
                      <p className="text-sm font-medium max-w-xs">Hyderabad, Telangana, India</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
