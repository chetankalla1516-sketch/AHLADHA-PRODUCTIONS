"use client";

import { motion } from "framer-motion";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="font-display text-4xl font-bold text-text-primary mb-8">Terms and Conditions</h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="prose prose-lg text-text-secondary"
          >
            <h2>Acceptance of Terms</h2>
            <p>
              By accessing and using the Ahladha Productions website and services, you agree to be bound by these Terms and Conditions.
            </p>

            <h2>Services</h2>
            <p>
              We provide photography and videography services including wedding photography, pre-wedding shoots, corporate photography, and event coverage as described on our website.
            </p>

            <h2>Bookings and Payments</h2>
            <p>
              A booking advance is required to confirm your event date. The remaining balance is due before or on the event date. Payment methods include bank transfer, UPI, and manual payment recording.
            </p>

            <h2>Cancellation Policy</h2>
            <p>
              Cancellations made more than 30 days before the event date are eligible for a partial refund of the advance payment. Cancellations within 30 days may result in forfeiture of the advance.
            </p>

            <h2>Deliverables</h2>
            <p>
              Edited photographs and videos will be delivered via online gallery within the timeframe specified in your package. Delivery timelines may vary based on package and workload.
            </p>

            <h2>Intellectual Property</h2>
            <p>
              Ahladha Productions retains copyright of all photographs and videos produced. Clients are granted a license for personal use and sharing on social media with attribution.
            </p>

            <h2>Limitation of Liability</h2>
            <p>
              We are not responsible for delays or failures due to circumstances beyond our control, including weather, equipment failure, or venue restrictions.
            </p>

            <h2>Governing Law</h2>
            <p>
              These terms are governed by the laws of India. Any disputes will be resolved in the courts of Hyderabad, Telangana.
            </p>

            <h2>Contact Us</h2>
            <p>
              For questions about these Terms, contact us at hello@ahladhaproductions.com.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

