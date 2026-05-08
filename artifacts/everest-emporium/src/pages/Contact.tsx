import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const inputClass = "w-full bg-transparent border-b border-border py-3 font-sans text-sm text-foreground placeholder:text-foreground/28 outline-none focus:border-primary transition-colors duration-500 tracking-wide";
  const labelClass = "font-sans text-[9px] tracking-[0.26em] uppercase text-foreground/35 block mb-1.5";

  return (
    <main className="min-h-screen bg-background pt-20" data-testid="contact-page">
      <div className="bg-secondary border-b border-border py-24 px-8 md:px-14">
        <div className="max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: "easeOut" }}>
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-primary/60 mb-5">Get in Touch</p>
            <h1 className="font-serif font-light text-foreground" style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}>Contact Us</h1>
            <div className="mt-5 w-10 h-px bg-primary/30" />
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-8 md:px-14 py-24 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-20">
        {/* Form */}
        <div>
          {sent ? (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: "easeOut" }}>
              <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-primary/60 mb-4">Message Received</p>
              <p className="font-serif text-2xl text-foreground mb-6">Thank you, {form.name.split(" ")[0] || "dear patron"}.</p>
              <p className="font-serif text-base italic text-foreground/55 leading-relaxed">
                We have received your message and will respond within one to two business days. For urgent matters, please reach us directly at{" "}
                <span className="text-primary">hello@everestemporium.com</span>.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                <div>
                  <label className={labelClass}>Your Name</label>
                  <input required value={form.name} onChange={set("name")} placeholder="Margaret Langley" className={inputClass} data-testid="input-contact-name" />
                </div>
                <div>
                  <label className={labelClass}>Email Address</label>
                  <input required type="email" value={form.email} onChange={set("email")} placeholder="margaret@example.com" className={inputClass} data-testid="input-contact-email" />
                </div>
              </div>
              <div>
                <label className={labelClass}>Subject</label>
                <select value={form.subject} onChange={set("subject")} className={inputClass} data-testid="input-contact-subject">
                  <option value="">Select a topic…</option>
                  <option>Product Enquiry</option>
                  <option>Order Status</option>
                  <option>Returns & Refunds</option>
                  <option>Bespoke Commission</option>
                  <option>Wholesale Enquiry</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Your Message</label>
                <textarea
                  required
                  value={form.message}
                  onChange={set("message")}
                  rows={5}
                  placeholder="How may we assist you?"
                  className={`${inputClass} resize-none`}
                  data-testid="input-contact-message"
                />
              </div>
              <button
                type="submit"
                data-testid="button-contact-submit"
                className="self-start font-sans text-[10px] tracking-[0.26em] uppercase bg-primary text-primary-foreground px-10 py-4 hover:bg-primary/88 transition-all duration-700 ease-in-out"
              >
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col gap-12">
          {[
            { label: "Email", value: "hello@everestemporium.com", sub: "We respond within 1–2 business days" },
            { label: "Atelier", value: "Thamel, Kathmandu 44600", sub: "Nepal — open by appointment" },
            { label: "Hours", value: "Monday to Saturday", sub: "09:00 – 18:00 NST (GMT+5:45)" },
          ].map(({ label, value, sub }) => (
            <div key={label}>
              <p className="font-sans text-[9px] tracking-[0.26em] uppercase text-foreground/30 mb-2">{label}</p>
              <p className="font-serif text-base text-foreground">{value}</p>
              <p className="font-sans text-xs text-foreground/35 mt-1">{sub}</p>
            </div>
          ))}

          <div className="border-t border-border pt-10">
            <p className="font-sans text-[9px] tracking-[0.26em] uppercase text-foreground/30 mb-5">Follow the Journey</p>
            <div className="flex flex-col gap-3">
              {["Instagram — @everestemporium", "Journal — Stories from Kathmandu"].map((s) => (
                <a key={s} href="#" className="font-sans text-xs text-foreground/45 hover:text-primary transition-colors duration-500">{s}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
