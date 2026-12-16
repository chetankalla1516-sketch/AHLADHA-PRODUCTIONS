"use client";

import { motion } from "framer-motion";
import { HelpCircle, ChevronDown, Calendar, Camera, Users } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const faqs = [
  {
    question: "How far in advance should I book my wedding photography?",
    answer: "We recommend booking at least 3-6 months in advance, especially during peak wedding season (October to March). Popular dates get booked quickly, so early booking ensures availability.",
  },
  {
    question: "Do you travel outside Hyderabad for events?",
    answer: "Yes, we travel for destination weddings and events across India. Travel, accommodation, and logistics charges apply separately and will be included in your quotation.",
  },
  {
    question: "How long does it take to receive edited photos?",
    answer: "Basic editing takes 2-3 weeks, while premium editing takes 4-6 weeks. Rush delivery options are available on request for an additional fee.",
  },
  {
    question: "Can we choose our own locations for pre-wedding shoots?",
    answer: "Absolutely! We can shoot at your preferred locations or suggest beautiful spots based on your style and preferences. We also assist with location scouting.",
  },
  {
    question: "Do you provide raw, unedited photos?",
    answer: "We provide professionally edited high-resolution photos. Raw files are not typically included but can be discussed based on your package.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept bank transfers, UPI, credit/debit cards, and Razorpay online payments. A booking advance is required to confirm your date.",
  },
  {
    question: "Can we reschedule our event date?",
    answer: "Yes, rescheduling is possible subject to availability. Please contact us as early as possible to discuss date changes.",
  },
  {
    question: "Do you offer custom packages?",
    answer: "Yes, we offer custom packages tailored to your specific requirements, budget, and event needs. Contact us for a personalized quotation.",
  },
];

const faqItemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.3, },
  }),
};

const chevronVariants = {
  closed: { rotate: 0 },
  open: { rotate: 180 },
};

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">Frequently Asked Questions</h1>
            <p className="text-text-secondary text-lg">
              Everything you need to know about booking Ahladha Productions.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                variants={faqItemVariants}
                custom={index}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card className="hover:border-brand-primary/50 transition-all">
                  <CardHeader
                    className="flex items-center justify-between p-4 cursor-pointer bg-accent/50 rounded-lg"
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  >
                    <span className="text-text-primary font-medium">{faq.question}</span>
                    <motion.span
                      variants={chevronVariants}
                      animate={openIndex === index ? "open" : "closed"}
                      transition={{ }}
                      className="ml-1"
                    >
                      <ChevronDown className="h-5 w-5 transition-transform" />
                    </motion.span>
                  </CardHeader>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="CardContent pt-0 pb-4"
                    >
                      <p className="text-text-secondary">{faq.answer}</p>
                    </motion.div>
                  )}
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-16 text-center"
          >
            <p className="text-text-secondary mb-6">
              Still have questions? We're here to help.
            </p>
            <Button variant="brand" asChild>
              <a href="/contact">Contact Us</a>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

