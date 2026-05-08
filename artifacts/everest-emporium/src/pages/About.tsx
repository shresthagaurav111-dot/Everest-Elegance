import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";

const artisans = [
  {
    name: "Ram Bahadur Shakya",
    role: "Master Bowl Artisan — 3rd Generation",
    bio: "Ram Bahadur has been hand-hammering singing bowls in his Bhaktapur workshop for over thirty years, continuing a lineage his grandfather began in 1934. Each bowl he creates is a collaboration between himself and the metal itself.",
    origin: "Bhaktapur, Nepal",
  },
  {
    name: "Fatima Bano",
    role: "Master Pashmina Weaver",
    bio: "Trained from the age of eight in the Kani weave technique of the Kashmir Valley, Fatima creates textiles of a fineness that takes breath away. Her ring shawls have been worn by collectors in Geneva, London, and Tokyo.",
    origin: "Srinagar, Kashmir",
  },
  {
    name: "Tenzin Dorje",
    role: "Karma Gadri Thangka Master",
    bio: "Tenzin trained for twelve years under a Karma Gadri lineage holder in Kathmandu before creating his first solo Thangka. His mineral pigments are sourced from the same mountains that inspired the paintings' subjects.",
    origin: "Kathmandu, Nepal",
  },
];

export default function About() {
  return (
    <main className="min-h-screen bg-background pt-20" data-testid="about-page">
      {/* Hero */}
      <div className="bg-secondary border-b border-border py-28 px-8 md:px-14">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: "easeOut" }}>
            <p className="font-sans text-[10px] tracking-[0.32em] uppercase text-primary/60 mb-6">Our Story</p>
            <h1 className="font-serif font-light text-foreground leading-snug mb-8" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
              Preserving the<br /><em>Sublime</em>
            </h1>
            <div className="w-10 h-px bg-primary/30 mb-10" />
            <p className="font-serif text-xl md:text-2xl text-foreground/55 font-light italic leading-loose max-w-2xl">
              Everest Emporium was founded in Kathmandu in 1988 with a single, enduring mission: to bring the world's most extraordinary Himalayan artifacts to the collectors who will truly cherish them.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Story */}
      <div className="py-32 px-8 md:px-14">
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease: "easeOut" }} className="mb-24">
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-primary/60 mb-8">The Beginning</p>
            <div className="font-serif text-lg text-foreground/60 leading-loose space-y-6">
              <p>
                Our founder, Prakash Sharma, spent his childhood in the workshops and temples of Bhaktapur, watching master craftsmen transform raw metal into resonant instruments, raw fibre into weightless luxury, and blank canvas into sacred maps of consciousness.
              </p>
              <p>
                He understood what few outsiders could: that these objects were not merely beautiful, but alive. Each one carried the intention of its maker, the geography of its origin, and the accumulated wisdom of generations.
              </p>
              <p>
                Everest Emporium was his answer to a world that increasingly consumed without understanding. Here, every piece is accompanied by its story — the artisan's name, the technique, the materials, the tradition. To own something from Everest Emporium is to become a guardian of living heritage.
              </p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease: "easeOut" }}>
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-primary/60 mb-8">Our Commitment</p>
            <div className="font-serif text-lg text-foreground/60 leading-loose space-y-6">
              <p>
                We work directly with fewer than twenty artisan families across Nepal and Kashmir. This is not a supply chain — it is a relationship. We visit each workshop. We understand each technique. We pay prices that honour the extraordinary skill involved, and we never rush a piece.
              </p>
              <p>
                Thirty percent of our profits fund the Himalayan Craft Apprenticeship Program, which trains the next generation of artisans in techniques that would otherwise disappear within a generation.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Artisans */}
      <div className="bg-secondary border-t border-border py-28 px-8 md:px-14">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: "easeOut" }} className="mb-20">
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-primary/60 mb-5">The Makers</p>
            <h2 className="font-serif font-light text-foreground" style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}>
              Our Artisan Partners
            </h2>
            <div className="mt-5 w-10 h-px bg-primary/30" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {artisans.map((a, i) => (
              <motion.div
                key={a.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.85, ease: "easeOut" }}
                className="bg-background p-10"
                data-testid={`artisan-${i}`}
              >
                <div className="w-8 h-px bg-primary/35 mb-8" />
                <h3 className="font-serif text-xl text-foreground mb-1">{a.name}</h3>
                <p className="font-sans text-[10px] tracking-[0.16em] uppercase text-primary/55 mb-6">{a.role}</p>
                <p className="font-serif text-base text-foreground/55 leading-relaxed mb-6">{a.bio}</p>
                <p className="font-sans text-[9px] tracking-[0.2em] uppercase text-foreground/28">{a.origin}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-28 px-8 md:px-14 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease: "easeOut" }}>
          <p className="font-serif text-xl md:text-2xl italic text-foreground/55 max-w-xl mx-auto leading-loose mb-12">
            Every piece in our collection carries a life's worth of mastery. We invite you to hold a piece of that history.
          </p>
          <Link href="/" className="inline-block font-sans text-[10px] tracking-[0.28em] uppercase border-b border-foreground/20 pb-0.5 text-foreground/45 hover:text-primary hover:border-primary transition-all duration-700">
            Explore the Collection
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
