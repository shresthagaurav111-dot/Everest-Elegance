import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { KineticText } from '@/components/KineticText';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';

const products = [
  {
    id: 1,
    title: "Singing Bowls",
    description: "Hand-hammered alloys resonating with cosmic frequencies.",
    image: "/images/bowl.png",
  },
  {
    id: 2,
    title: "Pashmina Scarves",
    description: "Woven clouds of Himalayan warmth, delicate yet enduring.",
    image: "/images/scarf.png",
  },
  {
    id: 3,
    title: "Thangka Paintings",
    description: "Vibrant spiritual cartography detailed in 24k gold.",
    image: "/images/thangka.png",
  },
];

export default function Home() {
  const { scrollY } = useScroll();
  const navBackground = useTransform(
    scrollY,
    [0, 50],
    ['rgba(6, 11, 30, 0)', 'rgba(6, 11, 30, 0.85)']
  );
  const navBackdrop = useTransform(
    scrollY,
    [0, 50],
    ['blur(0px)', 'blur(12px)']
  );

  const heroY = useTransform(scrollY, [0, 1000], [0, 300]);
  const heroOpacity = useTransform(scrollY, [0, 800], [1, 0]);

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navigation */}
      <motion.nav 
        style={{ backgroundColor: navBackground, backdropFilter: navBackdrop }}
        className="fixed top-0 left-0 right-0 z-50 py-6 px-8 md:px-16 flex justify-between items-center border-b border-white/5 transition-all duration-300"
      >
        <div className="font-serif text-2xl font-semibold tracking-widest text-primary">
          EVEREST EMPORIUM
        </div>
        <div className="hidden md:flex space-x-8 text-sm font-sans tracking-widest uppercase">
          <a href="#collections" className="hover:text-primary transition-colors">Collections</a>
          <a href="#heritage" className="hover:text-primary transition-colors">Heritage</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Background Texture/Gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background z-0" />
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} />
        
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 text-center px-4"
        >
          <h1 className="font-serif text-5xl md:text-8xl lg:text-9xl font-bold leading-tight mb-6 text-foreground drop-shadow-2xl">
            <KineticText text="HIMALAYAN" delay={0.2} />
            <br />
            <KineticText text="MASTERY" className="text-primary italic" delay={0.8} />
          </h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="text-lg md:text-2xl font-sans text-muted-foreground max-w-2xl mx-auto tracking-wide"
          >
            Centuries-old craftsmanship curated for the discerning collector.
          </motion.p>
        </motion.div>
      </section>

      {/* Product Showcase */}
      <section id="collections" className="py-32 px-8 md:px-16 bg-card relative z-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20 text-center md:text-left"
          >
            <h2 className="font-serif text-4xl md:text-6xl text-primary mb-4">Curated Artifacts</h2>
            <p className="text-muted-foreground font-sans max-w-xl text-lg">
              Explore our collection of authentically crafted pieces, each carrying the soul of its maker and the spirit of the mountains.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {products.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.8 }}
                className="group cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-muted mb-6 border border-white/5 group-hover:border-primary/50 transition-colors duration-500">
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                  <img 
                    src={product.image} 
                    alt={product.title}
                    className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                <h3 className="font-serif text-2xl mb-2 group-hover:text-primary transition-colors">{product.title}</h3>
                <p className="font-sans text-muted-foreground mb-6 flex-grow">{product.description}</p>
                <div className="flex items-center text-sm font-sans tracking-widest uppercase text-primary opacity-80 group-hover:opacity-100 transition-opacity">
                  Explore Collection <ChevronRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Heritage Section */}
      <section id="heritage" className="py-40 px-8 md:px-16 relative z-20 overflow-hidden">
        <div className="absolute inset-0 bg-background" />
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="font-serif text-5xl md:text-7xl text-primary italic mb-10">
              Echoes of Eternity
            </h2>
            <p className="font-serif text-xl md:text-3xl leading-relaxed text-foreground/90 mb-12">
              Our artisans do not simply make; they channel. From the resonant forging of bronze to the meticulous threading of cashmere, Everest Emporium safeguards the profound heritage of Kathmandu. We invite you to hold a piece of history.
            </p>
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-sans tracking-widest uppercase px-8 py-6 rounded-none">
              Discover Our Story
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-white/5 py-12 px-8 md:px-16 relative z-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="font-serif text-xl text-primary mb-6 md:mb-0">
            EVEREST EMPORIUM
          </div>
          <div className="flex space-x-6 font-sans text-sm tracking-wider text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Instagram</a>
            <a href="#" className="hover:text-primary transition-colors">Journal</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 text-center md:text-left text-xs font-sans text-muted-foreground/50 uppercase tracking-widest">
          &copy; {new Date().getFullYear()} Everest Emporium. Preserving the sublime.
        </div>
      </footer>
    </main>
  );
}
