import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { KineticText } from '@/components/KineticText';
import { ShoppingBag, ChevronRight, Minus, Plus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const products = [
  {
    id: 1,
    category: "Singing Bowls",
    name: "Artisan's Voice",
    subtitle: "432 Hz Hand-Hammered Himalayan Bowl",
    description: "Hand-forged from a sacred seven-metal alloy by master craftsmen in Bhaktapur. Each strike dissolves into sustained resonance that stills the mind.",
    price: "$485",
    image: "/images/bowl.png",
  },
  {
    id: 2,
    category: "Singing Bowls",
    name: "Sacred Resonance",
    subtitle: "Seven-Metal Ceremonial Singing Bowl",
    description: "Commissioned from a third-generation artisan lineage, this bowl carries the unbroken tradition of Himalayan sound healing in every curve.",
    price: "$720",
    image: "/images/bowl.png",
  },
  {
    id: 3,
    category: "Pashmina Scarves",
    name: "Saffron Dream",
    subtitle: "Pure Pashmina Hand-Woven Wrap",
    description: "Spun from the finest underbelly fibres of Changthangi goats at 14,000 feet. Warmth made weightless — softer than a whisper.",
    price: "$380",
    image: "/images/scarf.png",
  },
  {
    id: 4,
    category: "Pashmina Scarves",
    name: "Midnight Bloom",
    subtitle: "Cashmere Ring Shawl — Limited Edition",
    description: "A ring shawl so fine it passes through a finger ring. Deep jewel tones, hand-dyed with natural Himalayan pigments by mountain weavers.",
    price: "$520",
    image: "/images/scarf.png",
  },
  {
    id: 5,
    category: "Thangkas",
    name: "Wheel of Life",
    subtitle: "Hand-Painted Bhavachakra Thangka",
    description: "Rendered in natural mineral pigments on cotton canvas by a Karma Gadri school master over four months of meditative, devoted creation.",
    price: "$1,850",
    image: "/images/thangka.png",
  },
  {
    id: 6,
    category: "Thangkas",
    name: "Green Tara",
    subtitle: "24k Gold-Illuminated Thangka, Framed",
    description: "The embodiment of compassion in motion. Pure gold leaf borders, lapis lazuli blues, mounted in a hand-carved sandalwood and silk frame.",
    price: "$2,400",
    image: "/images/thangka.png",
  },
];

const categoryColors: Record<string, string> = {
  "Singing Bowls": "hsl(30 30% 55%)",
  "Pashmina Scarves": "hsl(200 20% 55%)",
  "Thangkas": "hsl(340 20% 55%)",
};

export default function Home() {
  const [cartCount, setCartCount] = useState(0);
  const { toast } = useToast();

  const { scrollY } = useScroll();

  const navBackground = useTransform(
    scrollY,
    [0, 60],
    ['rgba(251, 249, 245, 0)', 'rgba(251, 249, 245, 0.94)']
  );
  const navBackdrop = useTransform(
    scrollY,
    [0, 60],
    ['blur(0px)', 'blur(14px)']
  );
  const navBorder = useTransform(
    scrollY,
    [0, 60],
    ['rgba(180, 160, 135, 0)', 'rgba(180, 160, 135, 0.25)']
  );

  const heroY = useTransform(scrollY, [0, 900], [0, 220]);
  const heroOpacity = useTransform(scrollY, [0, 700], [1, 0]);

  const addToCart = (productName: string) => {
    setCartCount((c) => c + 1);
    toast({
      title: "Added to your collection",
      description: `${productName} has been placed in your cart.`,
      duration: 3000,
    });
  };

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">

      {/* Navigation */}
      <motion.nav
        style={{
          backgroundColor: navBackground,
          backdropFilter: navBackdrop,
          borderBottomColor: navBorder,
        }}
        className="fixed top-0 left-0 right-0 z-50 py-5 px-8 md:px-16 flex justify-between items-center border-b transition-colors duration-700"
        data-testid="nav-bar"
      >
        <div className="font-serif text-xl font-semibold tracking-[0.2em] text-foreground">
          EVEREST EMPORIUM
        </div>

        <div className="hidden md:flex items-center space-x-10 text-xs font-sans tracking-[0.18em] uppercase text-foreground/70">
          <a href="#collections" className="hover:text-primary transition-colors duration-500">Collections</a>
          <a href="#heritage" className="hover:text-primary transition-colors duration-500">Heritage</a>
          <a href="#contact" className="hover:text-primary transition-colors duration-500">Contact</a>
        </div>

        <button
          data-testid="cart-button"
          aria-label="Shopping cart"
          className="relative p-1 text-foreground/70 hover:text-primary transition-colors duration-500"
        >
          <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
          {cartCount > 0 && (
            <motion.span
              key={cartCount}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              data-testid="cart-count"
              className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-primary text-primary-foreground text-[9px] font-sans font-semibold flex items-center justify-center"
            >
              {cartCount}
            </motion.span>
          )}
        </button>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            background: 'radial-gradient(ellipse 80% 60% at 50% 40%, hsl(30 35% 92%) 0%, hsl(36 40% 97%) 70%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none z-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 text-center px-6"
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 1.2, ease: 'easeOut' }}
            className="font-sans text-xs tracking-[0.35em] uppercase text-primary/70 mb-10"
            data-testid="hero-eyebrow"
          >
            Kathmandu · Est. 1988
          </motion.p>

          <h1
            className="font-serif font-light leading-[0.95] mb-8 text-foreground"
            style={{ fontSize: 'clamp(3.5rem, 12vw, 9rem)' }}
            data-testid="hero-heading"
          >
            <KineticText text="HIMALAYAN" delay={0.2} />
            <br />
            <KineticText
              text="MASTERY"
              className="italic text-primary"
              delay={0.7}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 1.2, ease: 'easeOut' }}
            className="font-serif text-lg md:text-2xl text-foreground/55 max-w-xl mx-auto leading-relaxed font-light italic"
            data-testid="hero-tagline"
          >
            Centuries of craftsmanship, curated for the discerning collector.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2, duration: 1 }}
            className="mt-14"
          >
            <a
              href="#collections"
              data-testid="hero-cta"
              className="inline-block font-sans text-xs tracking-[0.25em] uppercase text-foreground/50 border-b border-foreground/20 pb-0.5 hover:text-primary hover:border-primary transition-all duration-700"
            >
              Explore the Collection
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.8, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-10 bg-foreground/20"
          />
        </motion.div>
      </section>

      {/* Collections Section */}
      <section
        id="collections"
        className="py-36 px-8 md:px-16 bg-secondary"
        data-testid="collections-section"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="mb-24"
          >
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-primary/60 mb-5">
              Curated Artifacts
            </p>
            <h2
              className="font-serif font-light text-foreground"
              style={{ fontSize: 'clamp(2rem, 6vw, 4.5rem)' }}
            >
              The Collection
            </h2>
            <div className="mt-4 w-10 h-px bg-primary/40" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-20">
            {products.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: (i % 3) * 0.15, duration: 0.9, ease: 'easeOut' }}
                className="group flex flex-col"
                data-testid={`card-product-${product.id}`}
              >
                {/* Image */}
                <div className="relative aspect-[3/4] overflow-hidden bg-card mb-7">
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10"
                    style={{ background: 'rgba(180, 145, 100, 0.06)' }}
                  />
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover scale-100 group-hover:scale-[1.03] transition-transform duration-[1200ms] ease-in-out"
                    data-testid={`img-product-${product.id}`}
                  />
                  <div
                    className="absolute top-4 left-4 z-20 font-sans text-[9px] tracking-[0.22em] uppercase px-2.5 py-1"
                    style={{
                      color: categoryColors[product.category],
                      background: 'rgba(251,249,245,0.85)',
                    }}
                  >
                    {product.category}
                  </div>
                </div>

                {/* Info */}
                <div className="flex-grow flex flex-col">
                  <div className="flex justify-between items-baseline mb-1.5">
                    <h3 className="font-serif text-xl text-foreground group-hover:text-primary transition-colors duration-700">
                      {product.name}
                    </h3>
                    <span
                      className="font-serif text-base text-primary/80 ml-4 whitespace-nowrap"
                      data-testid={`text-price-${product.id}`}
                    >
                      {product.price}
                    </span>
                  </div>

                  <p
                    className="font-sans text-xs tracking-[0.12em] text-muted-foreground uppercase mb-3"
                    data-testid={`text-subtitle-${product.id}`}
                  >
                    {product.subtitle}
                  </p>

                  <p className="font-serif text-base text-foreground/60 leading-relaxed flex-grow mb-7">
                    {product.description}
                  </p>

                  <div className="flex items-center gap-4 mt-auto">
                    <button
                      data-testid={`button-add-to-cart-${product.id}`}
                      onClick={() => addToCart(product.name)}
                      className="flex-1 font-sans text-xs tracking-[0.2em] uppercase border border-primary text-primary py-3 px-4 hover:bg-primary hover:text-primary-foreground transition-all duration-700 ease-in-out"
                    >
                      Add to Cart
                    </button>
                    <button
                      data-testid={`link-explore-${product.id}`}
                      className="font-sans text-xs tracking-[0.15em] uppercase text-foreground/40 border-b border-transparent hover:text-primary hover:border-primary/40 transition-all duration-700 ease-in-out pb-px whitespace-nowrap"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Heritage Section */}
      <section
        id="heritage"
        className="py-44 px-8 md:px-16 bg-background"
        data-testid="heritage-section"
      >
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          >
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-primary/60 mb-8">
              Our Heritage
            </p>
            <h2
              className="font-serif font-light italic text-foreground leading-snug mb-10"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)' }}
              data-testid="heritage-heading"
            >
              Echoes of Eternity
            </h2>
            <div className="w-8 h-px bg-primary/30 mx-auto mb-12" />
            <p
              className="font-serif text-xl md:text-2xl leading-loose text-foreground/60 font-light mb-16"
              data-testid="heritage-body"
            >
              Our artisans do not simply make — they channel. From the resonant
              forging of bronze to the meticulous threading of Himalayan cashmere,
              Everest Emporium safeguards the profound heritage of Kathmandu's
              living craft traditions. We invite you to hold a piece of that history.
            </p>
            <a
              href="#contact"
              data-testid="link-discover-story"
              className="inline-block font-sans text-xs tracking-[0.25em] uppercase text-foreground/50 border-b border-foreground/20 pb-0.5 hover:text-primary hover:border-primary/40 transition-all duration-700"
            >
              Discover Our Story
            </a>
          </motion.div>
        </div>
      </section>

      {/* Divider */}
      <div className="px-8 md:px-16">
        <div className="max-w-7xl mx-auto border-t border-border" />
      </div>

      {/* Footer */}
      <footer
        id="contact"
        className="bg-background py-16 px-8 md:px-16"
        data-testid="footer"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-14">
          <div>
            <div className="font-serif text-base tracking-[0.2em] text-foreground mb-5">
              EVEREST EMPORIUM
            </div>
            <p className="font-serif text-sm text-foreground/45 leading-relaxed italic">
              Preserving the sublime,<br />one artifact at a time.
            </p>
          </div>

          <div>
            <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-foreground/35 mb-5">
              Navigate
            </p>
            <div className="flex flex-col gap-3 font-sans text-sm text-foreground/55">
              <a href="#collections" className="hover:text-primary transition-colors duration-500">Collections</a>
              <a href="#heritage" className="hover:text-primary transition-colors duration-500">Heritage</a>
              <a href="#contact" className="hover:text-primary transition-colors duration-500">Contact</a>
            </div>
          </div>

          <div>
            <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-foreground/35 mb-5">
              Connect
            </p>
            <div className="flex flex-col gap-3 font-sans text-sm text-foreground/55">
              <a href="#" className="hover:text-primary transition-colors duration-500">Instagram</a>
              <a href="#" className="hover:text-primary transition-colors duration-500">Journal</a>
              <a href="#" className="hover:text-primary transition-colors duration-500">Newsletter</a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-foreground/30">
            &copy; {new Date().getFullYear()} Everest Emporium. All rights reserved.
          </p>
          <div className="flex gap-6 font-sans text-[10px] tracking-[0.18em] uppercase text-foreground/30">
            <a href="#" className="hover:text-foreground/50 transition-colors duration-500">Privacy</a>
            <a href="#" className="hover:text-foreground/50 transition-colors duration-500">Terms</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
