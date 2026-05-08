import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { KineticText } from "@/components/KineticText";
import { useStore } from "@/context/StoreContext";
import { products } from "@/data/products";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={`w-2.5 h-2.5 ${i <= Math.round(rating) ? "text-primary" : "text-foreground/15"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Home() {
  const { addToCart } = useStore();
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 900], [0, 200]);
  const heroOpacity = useTransform(scrollY, [0, 700], [1, 0]);

  const featured = products;

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">

      {/* Hero */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden" data-testid="hero-section">
        <div className="absolute inset-0 z-0" style={{ background: "radial-gradient(ellipse 80% 60% at 50% 40%, hsl(30 35% 92%) 0%, hsl(36 40% 97%) 70%)" }} />
        <div className="absolute inset-0 opacity-[0.022] pointer-events-none z-0" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }} />

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10 text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 1.2, ease: "easeOut" }}
            className="font-sans text-[10px] tracking-[0.38em] uppercase text-primary/65 mb-10"
            data-testid="hero-eyebrow"
          >
            Kathmandu · Est. 1988
          </motion.p>

          <h1 className="font-serif font-light leading-[0.92] mb-9 text-foreground" style={{ fontSize: "clamp(3.5rem, 11.5vw, 9rem)" }} data-testid="hero-heading">
            <KineticText text="HIMALAYAN" delay={0.2} />
            <br />
            <KineticText text="MASTERY" className="italic text-primary" delay={0.72} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 1.2, ease: "easeOut" }}
            className="font-serif text-lg md:text-2xl text-foreground/50 max-w-xl mx-auto leading-relaxed font-light italic"
            data-testid="hero-tagline"
          >
            Centuries of craftsmanship, curated for the discerning collector.
          </motion.p>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2, duration: 1 }} className="mt-14">
            <Link
              href="#collections"
              data-testid="hero-cta"
              className="inline-block font-sans text-[10px] tracking-[0.28em] uppercase text-foreground/45 border-b border-foreground/18 pb-0.5 hover:text-primary hover:border-primary transition-all duration-700"
            >
              Explore the Collection
            </Link>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.8, duration: 1 }} className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <motion.div animate={{ y: [0, 7, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }} className="w-px h-10 bg-foreground/18 mx-auto" />
        </motion.div>
      </section>

      {/* Category bands */}
      <section className="bg-secondary border-y border-border py-10 px-8 md:px-14 overflow-x-auto">
        <div className="max-w-7xl mx-auto flex gap-16 md:justify-center min-w-max md:min-w-0">
          {[
            { label: "Singing Bowls", sub: "Sacred sound instruments", href: "/collections/singing-bowls" },
            { label: "Pashmina Scarves", sub: "Himalayan textile mastery", href: "/collections/pashmina-scarves" },
            { label: "Thangkas", sub: "Sacred scroll paintings", href: "/collections/thangkas" },
          ].map((cat) => (
            <Link key={cat.label} href={cat.href} data-testid={`band-${cat.href.split("/").pop()}`}
              className="group flex flex-col items-center text-center cursor-pointer">
              <p className="font-serif text-base md:text-lg text-foreground group-hover:text-primary transition-colors duration-500">{cat.label}</p>
              <p className="font-sans text-[9px] tracking-[0.18em] uppercase text-foreground/35 mt-1">{cat.sub}</p>
              <div className="mt-3 w-0 group-hover:w-6 h-px bg-primary transition-all duration-700 ease-in-out" />
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section id="collections" className="py-36 px-8 md:px-14 bg-background" data-testid="collections-section">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease: "easeOut" }} className="mb-24">
            <p className="font-sans text-[10px] tracking-[0.32em] uppercase text-primary/60 mb-5">Curated Artifacts</p>
            <h2 className="font-serif font-light text-foreground" style={{ fontSize: "clamp(2rem, 5.5vw, 4rem)" }}>The Collection</h2>
            <div className="mt-5 w-10 h-px bg-primary/35" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-20">
            {featured.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: (i % 3) * 0.12, duration: 0.9, ease: "easeOut" }}
                className="group flex flex-col"
                data-testid={`card-product-${product.id}`}
              >
                {/* Image */}
                <Link href={`/product/${product.id}`} className="block relative aspect-[3/4] overflow-hidden bg-secondary mb-7 cursor-pointer">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover scale-100 group-hover:scale-[1.04] transition-transform duration-[1100ms] ease-in-out"
                    data-testid={`img-product-${product.id}`}
                  />
                  <div className="absolute top-4 left-4 font-sans text-[9px] tracking-[0.22em] uppercase px-2.5 py-1 bg-background/88 text-foreground/55">
                    {product.category}
                  </div>
                  {product.stock <= 2 && (
                    <div className="absolute top-4 right-4 font-sans text-[9px] tracking-[0.15em] uppercase px-2.5 py-1 bg-primary/12 text-primary">
                      {product.stock === 1 ? "Last piece" : `Only ${product.stock} left`}
                    </div>
                  )}
                </Link>

                <div className="flex-grow flex flex-col">
                  <div className="flex justify-between items-baseline mb-1.5">
                    <Link href={`/product/${product.id}`}>
                      <h3 className="font-serif text-lg text-foreground group-hover:text-primary transition-colors duration-700 cursor-pointer">{product.name}</h3>
                    </Link>
                    <span className="font-serif text-base text-primary/75 ml-4 whitespace-nowrap" data-testid={`text-price-${product.id}`}>{product.priceDisplay}</span>
                  </div>

                  <p className="font-sans text-[10px] tracking-[0.14em] uppercase text-foreground/35 mb-3">{product.subtitle}</p>

                  <div className="flex items-center gap-2 mb-5">
                    <StarRating rating={product.rating} />
                    <span className="font-sans text-[10px] text-foreground/35">({product.reviewCount})</span>
                  </div>

                  <p className="font-serif text-sm text-foreground/55 leading-relaxed flex-grow mb-8">{product.description}</p>

                  <div className="flex items-center gap-4 mt-auto">
                    <button
                      data-testid={`button-add-to-cart-${product.id}`}
                      onClick={() => addToCart(product)}
                      className="flex-1 font-sans text-[10px] tracking-[0.22em] uppercase border border-primary text-primary py-3 px-4 hover:bg-primary hover:text-primary-foreground transition-all duration-700 ease-in-out"
                    >
                      Add to Cart
                    </button>
                    <Link
                      href={`/product/${product.id}`}
                      data-testid={`link-details-${product.id}`}
                      className="font-sans text-[10px] tracking-[0.16em] uppercase text-foreground/35 border-b border-transparent hover:text-primary hover:border-primary/40 transition-all duration-700 ease-in-out pb-px whitespace-nowrap"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Heritage section */}
      <section id="heritage" className="py-44 px-8 md:px-14 bg-secondary" data-testid="heritage-section">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: "easeOut" }}>
            <p className="font-sans text-[10px] tracking-[0.32em] uppercase text-primary/60 mb-8">Our Heritage</p>
            <h2 className="font-serif font-light italic text-foreground leading-snug mb-10" style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)" }} data-testid="heritage-heading">
              Echoes of Eternity
            </h2>
            <div className="w-8 h-px bg-primary/30 mx-auto mb-12" />
            <p className="font-serif text-xl md:text-2xl leading-loose text-foreground/55 font-light mb-16">
              Our artisans do not simply make — they channel. From the resonant forging of bronze to the meticulous threading of Himalayan cashmere, Everest Emporium safeguards the profound heritage of Kathmandu's living craft traditions. We invite you to hold a piece of that history.
            </p>
            <Link href="/about" data-testid="link-discover-story" className="inline-block font-sans text-[10px] tracking-[0.28em] uppercase text-foreground/45 border-b border-foreground/18 pb-0.5 hover:text-primary hover:border-primary/40 transition-all duration-700">
              Discover Our Story
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
