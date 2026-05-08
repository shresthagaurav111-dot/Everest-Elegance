import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";

const sections = [
  {
    title: "30-Day Return Window",
    body: "We accept returns within 30 days of delivery for all items in their original, undamaged condition. Items must be unused, unaltered, and returned in their original packaging with all accompanying certificates and accessories.",
  },
  {
    title: "Complimentary Returns",
    body: "Return shipping is complimentary for all customers. Upon initiating a return, we will provide a pre-paid shipping label within one business day. Simply re-pack the item carefully and arrange collection.",
  },
  {
    title: "How to Initiate a Return",
    body: "To begin a return, please contact us at hello@everestemporium.com with your order number and a brief note. We will respond within one business day with full instructions. Alternatively, use our Contact page.",
  },
  {
    title: "Refund Processing",
    body: "Once your return is received and inspected (typically within 3–5 business days of arrival), a full refund will be issued to your original payment method. Please allow an additional 3–7 business days for the refund to appear on your statement.",
  },
  {
    title: "Bespoke & Limited Edition Pieces",
    body: "Pieces marked as Limited Edition or Bespoke Commission are non-returnable except in the case of a fault or damage. Please contact us before placing an order for a bespoke piece to discuss your requirements thoroughly.",
  },
  {
    title: "Damaged or Incorrect Items",
    body: "In the rare event that your item arrives damaged or is not as described, please contact us within 48 hours of delivery. We will arrange a replacement or full refund, including return shipping, at no cost to you.",
  },
  {
    title: "Exchanges",
    body: "We do not currently offer direct exchanges. If you wish to exchange an item, please return the original piece for a refund and place a new order for the preferred item.",
  },
];

export default function ReturnPolicy() {
  return (
    <main className="min-h-screen bg-background pt-20" data-testid="returns-page">
      <div className="bg-secondary border-b border-border py-24 px-8 md:px-14">
        <div className="max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: "easeOut" }}>
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-primary/60 mb-5">Customer Care</p>
            <h1 className="font-serif font-light text-foreground" style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}>Return Policy</h1>
            <div className="mt-5 w-10 h-px bg-primary/30" />
            <p className="font-serif text-base italic text-foreground/50 mt-8 leading-relaxed">
              Your satisfaction is our absolute priority. We have made our returns process as simple and straightforward as possible.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-8 md:px-14 py-24">
        <div className="flex flex-col gap-14">
          {sections.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.8, ease: "easeOut" }}
              className="grid grid-cols-[1px_1fr] gap-8"
              data-testid={`policy-section-${i}`}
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
          <p className="font-serif text-base italic text-foreground/45 mb-8">
            For any questions not covered here, please do not hesitate to reach out. We are always happy to help.
          </p>
          <Link href="/contact" className="inline-block font-sans text-[10px] tracking-[0.26em] uppercase border-b border-foreground/20 pb-0.5 text-foreground/45 hover:text-primary hover:border-primary transition-all duration-700">
            Contact Us
          </Link>
        </div>
      </div>
    </main>
  );
}
