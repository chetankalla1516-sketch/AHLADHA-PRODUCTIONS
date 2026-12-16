"use client";

import { motion } from "framer-motion";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="font-display text-4xl font-bold text-text-primary mb-8">Privacy Policy</h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="prose prose-lg text-text-secondary"
          >
            <h2>Introduction</h2>
            <p>
              Ahladha Productions ("we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
            </p>

            <h2>Information We Collect</h2>
            <p>
              We may collect personal information such as your name, email address, phone number, and address when you submit a booking enquiry, contact form, or create an account.
            </p>

            <h2>How We Use Your Information</h2>
            <p>
              We use your information to respond to your inquiries, process bookings, send confirmations, provide services, and communicate about our offerings.
            </p>

            <h2>Information Sharing</h2>
            <p>
              We do not sell or rent your personal information to third parties. We may share information with service providers who assist with our operations (e.g., payment processing, email delivery).
            </p>

            <h2>Data Security</h2>
            <p>
              We implement appropriate security measures to protect your personal information from unauthorized access, alteration, or destruction.
            </p>

            <h2>Your Rights</h2>
            <p>
              You have the right to access, correct, or delete your personal information. You may also opt out of marketing communications at any time.
            </p>

            <h2>Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, please contact us at hello@ahladhaproductions.com.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

