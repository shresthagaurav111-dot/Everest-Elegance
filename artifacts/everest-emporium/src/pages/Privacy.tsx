import React from "react";
import { motion } from "framer-motion";

const sections = [
  {
    title: "Information We Collect",
    body: "We collect information you provide directly to us when placing an order, subscribing to our newsletter, or contacting us. This includes your name, email address, shipping address, and payment details. We also collect non-personal browsing data to improve your experience on our website.",
  },
  {
    title: "How We Use Your Information",
    body: "Your information is used solely to fulfil your orders, communicate with you about your purchases, send you our newsletter (if subscribed), and improve our services. We do not use your data for third-party advertising or sell it to any external party, ever.",
  },
  {
    title: "Payment Security",
    body: "All payment transactions are encrypted using industry-standard 256-bit SSL technology. We do not store your full card details on our servers. Payments are processed through PCI-DSS compliant payment processors.",
  },
  {
    title: "Cookies",
    body: "Our website uses essential cookies to maintain your session and cart, and optional analytics cookies to understand how visitors use our site. You may decline non-essential cookies at any time via your browser settings.",
  },
  {
    title: "Data Retention",
    body: "We retain your personal information for as long as necessary to fulfil the purposes outlined in this policy, including legal and accounting requirements. You may request deletion of your data at any time by contacting us.",
  },
  {
    title: "Your Rights",
    body: "You have the right to access, correct, or delete any personal information we hold about you. You may also object to processing or request data portability. To exercise any of these rights, please contact us at privacy@everestemporium.com.",
  },
  {
    title: "Third-Party Services",
    body: "We use a small number of trusted third-party services to operate our business, including payment processors and shipping partners. These services are bound by their own privacy policies and are not permitted to use your data for any purpose other than providing their service to us.",
  },
  {
    title: "Policy Updates",
    body: "We may update this Privacy Policy from time to time. Significant changes will be communicated to you via email or a notice on our website. Continued use of our services after such changes constitutes acceptance of the updated policy.",
  },
];

export default function Privacy() {
  return (
    <main className="min-h-screen bg-background pt-20" data-testid="privacy-page">
      <div className="bg-secondary border-b border-border py-24 px-8 md:px-14">
        <div className="max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: "easeOut" }}>
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-primary/60 mb-5">Legal</p>
            <h1 className="font-serif font-light text-foreground" style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}>Privacy Policy</h1>
            <div className="mt-5 w-10 h-px bg-primary/30" />
            <p className="font-sans text-xs text-foreground/30 tracking-wide mt-8">Last updated: May 2025</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-8 md:px-14 py-24">
        <p className="font-serif text-lg italic text-foreground/55 leading-relaxed mb-16">
          At Everest Emporium, we treat your personal information with the same care and discretion we bring to every piece in our collection. This policy explains what we collect, why, and how we protect it.
        </p>

        <div className="flex flex-col gap-14">
          {sections.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.8, ease: "easeOut" }}
              className="grid grid-cols-[1px_1fr] gap-8"
              data-testid={`privacy-section-${i}`}
            >
              <div className="w-px bg-primary/25 self-stretch" />
              <div>
                <h2 className="font-serif text-lg text-foreground mb-4">{s.title}</h2>
                <p className="font-serif text-base text-foreground/55 leading-relaxed">{s.body}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 pt-12 border-t border-border">
          <p className="font-sans text-[9px] tracking-[0.15em] text-foreground/30">
            For privacy-related enquiries: privacy@everestemporium.com<br />
            Everest Emporium · Thamel, Kathmandu 44600, Nepal
          </p>
        </div>
      </div>
    </main>
  );
}
