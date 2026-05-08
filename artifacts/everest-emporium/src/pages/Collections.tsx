import React from "react";
import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";
import { products, type ProductCategory } from "@/data/products";

const slugToCategory: Record<string, ProductCategory> = {
  "singing-bowls": "Singing Bowls",
  "pashmina-scarves": "Pashmina Scarves",
  "thangkas": "Thangkas",
};

const categoryDescriptions: Record<ProductCategory, string> = {
  "Singing Bowls": "Hand-forged in the ancient workshops of Bhaktapur, each bowl resonates with centuries of sacred craft. An instrument, a meditation, and a heirloom in one.",
  "Pashmina Scarves": "Spun from the underbelly fibres of Changthangi goats at altitude, our pashminas represent the absolute pinnacle of textile luxury.",
  "Thangkas": "Each thangka is a hand-painted cosmology — rendered over months by masters trained in ancient lineages, using mineral pigments that will outlast centuries.",
};

function Stars({ rating }: { rating: number }) {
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

export default function Collections() {
  const params = useParams<{ category: string }>();
  const category = slugToCategory[params.category];
  const { addToCart } = useStore();

  const filtered = category
    ? products.filter((p) => p.category === category)
    : products;

  return (
    <main className="min-h-screen bg-background pt-20" data-testid="collections-page">
      {/* Hero */}
      <div className="bg-secondary border-b border-border py-24 px-8 md:px-14">
        <div className="max-w-7xl mx-auto">
          <nav className="font-sans text-[10px] tracking-[0.16em] uppercase text-foreground/30 mb-8 flex gap-2">
            <Link href="/" className="hover:text-primary transition-colors duration-400">Home</Link>
            <span>/</span>
            <span className="text-foreground/55">{category ?? "All Collections"}</span>
          </nav>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: "easeOut" }}>
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-primary/60 mb-5">Collection</p>
            <h1 className="font-serif font-light text-foreground mb-6" style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}>
              {category ?? "All Artifacts"}
            </h1>
            {category && (
              <p className="font-serif text-base md:text-lg text-foreground/50 font-light italic max-w-2xl leading-relaxed">
                {categoryDescriptions[category]}
              </p>
            )}
          </motion.div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-8 md:px-14 py-20">
        <div className="flex justify-between items-baseline mb-16">
          <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-foreground/35">
            {filtered.length} piece{filtered.length !== 1 ? "s" : ""}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-20">
          {filtered.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: (i % 3) * 0.12, duration: 0.85, ease: "easeOut" }}
              className="group flex flex-col"
              data-testid={`card-product-${product.id}`}
            >
              <Link href={`/product/${product.id}`} className="block relative aspect-[3/4] overflow-hidden bg-secondary mb-7 cursor-pointer">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover scale-100 group-hover:scale-[1.04] transition-transform duration-[1100ms] ease-in-out"
                  data-testid={`img-product-${product.id}`}
                />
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
                  <span className="font-serif text-sm text-primary/75 ml-4 whitespace-nowrap" data-testid={`text-price-${product.id}`}>{product.priceDisplay}</span>
                </div>
                <p className="font-sans text-[10px] tracking-[0.14em] uppercase text-foreground/35 mb-3">{product.subtitle}</p>
                <div className="flex items-center gap-2 mb-5">
                  <Stars rating={product.rating} />
                  <span className="font-sans text-[9px] text-foreground/30">({product.reviewCount})</span>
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
    </main>
  );
}
