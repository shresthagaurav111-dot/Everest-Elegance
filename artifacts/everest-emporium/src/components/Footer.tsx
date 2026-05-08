import React, { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-card border-t border-border" data-testid="footer">
      {/* Newsletter strip */}
      <div className="border-b border-border">
        <div className="max-w-7xl mx-auto px-8 md:px-14 py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          <div className="max-w-xs">
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-primary/60 mb-3">Letters from Kathmandu</p>
            <h3 className="font-serif text-2xl font-light text-foreground leading-snug">
              Stories, arrivals, and the art of slow living.
            </h3>
          </div>
          <div className="flex-1 max-w-md">
            {subscribed ? (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-serif text-base italic text-primary"
              >
                Thank you — you'll hear from us soon.
              </motion.p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-stretch border-b border-foreground/25 pb-px gap-4">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  data-testid="input-newsletter-email"
                  className="flex-1 bg-transparent font-sans text-sm text-foreground placeholder:text-foreground/30 outline-none tracking-wide py-2"
                />
                <button
                  type="submit"
                  data-testid="button-newsletter-subscribe"
                  className="font-sans text-[10px] tracking-[0.22em] uppercase text-foreground/50 hover:text-primary transition-colors duration-500 whitespace-nowrap py-2"
                >
                  Subscribe
                </button>
              </form>
            )}
            <p className="font-sans text-[9px] tracking-wide text-foreground/25 mt-3">
              Occasional notes. No noise. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="max-w-7xl mx-auto px-8 md:px-14 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2 md:col-span-1">
          <p className="font-serif text-base tracking-[0.2em] text-foreground mb-4">EVEREST EMPORIUM</p>
          <p className="font-serif text-sm text-foreground/40 italic leading-relaxed">
            Preserving the sublime,<br />one artifact at a time.
          </p>
        </div>

        <div>
          <p className="font-sans text-[9px] tracking-[0.28em] uppercase text-foreground/30 mb-5">Collections</p>
          <div className="flex flex-col gap-3.5">
            <Link href="/collections/singing-bowls" className="font-sans text-xs text-foreground/55 hover:text-primary transition-colors duration-500">Singing Bowls</Link>
            <Link href="/collections/pashmina-scarves" className="font-sans text-xs text-foreground/55 hover:text-primary transition-colors duration-500">Pashmina Scarves</Link>
            <Link href="/collections/thangkas" className="font-sans text-xs text-foreground/55 hover:text-primary transition-colors duration-500">Thangkas</Link>
          </div>
        </div>

        <div>
          <p className="font-sans text-[9px] tracking-[0.28em] uppercase text-foreground/30 mb-5">Company</p>
          <div className="flex flex-col gap-3.5">
            <Link href="/about" className="font-sans text-xs text-foreground/55 hover:text-primary transition-colors duration-500">About Us</Link>
            <Link href="/contact" className="font-sans text-xs text-foreground/55 hover:text-primary transition-colors duration-500">Contact</Link>
            <a href="#" className="font-sans text-xs text-foreground/55 hover:text-primary transition-colors duration-500">Journal</a>
            <a href="#" className="font-sans text-xs text-foreground/55 hover:text-primary transition-colors duration-500">Instagram</a>
          </div>
        </div>

        <div>
          <p className="font-sans text-[9px] tracking-[0.28em] uppercase text-foreground/30 mb-5">Support</p>
          <div className="flex flex-col gap-3.5">
            <Link href="/returns" className="font-sans text-xs text-foreground/55 hover:text-primary transition-colors duration-500">Return Policy</Link>
            <Link href="/privacy" className="font-sans text-xs text-foreground/55 hover:text-primary transition-colors duration-500">Privacy Policy</Link>
            <Link href="/contact" className="font-sans text-xs text-foreground/55 hover:text-primary transition-colors duration-500">Shipping Info</Link>
            <Link href="/contact" className="font-sans text-xs text-foreground/55 hover:text-primary transition-colors duration-500">FAQ</Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-8 md:px-14 py-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="font-sans text-[9px] tracking-[0.2em] uppercase text-foreground/25">
            &copy; {new Date().getFullYear()} Everest Emporium. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="font-sans text-[9px] tracking-[0.18em] uppercase text-foreground/25 hover:text-foreground/50 transition-colors duration-500">Privacy</Link>
            <Link href="/returns" className="font-sans text-[9px] tracking-[0.18em] uppercase text-foreground/25 hover:text-foreground/50 transition-colors duration-500">Returns</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
