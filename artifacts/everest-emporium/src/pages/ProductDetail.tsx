import React, { useState } from "react";
import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { Heart, Minus, Plus, ArrowLeft, Shield, Truck, RefreshCw } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { products, reviews } from "@/data/products";

function Stars({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" }) {
  const sz = size === "md" ? "w-4 h-4" : "w-3 h-3";
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={`${sz} ${i <= Math.round(rating) ? "text-primary" : "text-foreground/15"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function ProductDetail() {
  const params = useParams<{ id: string }>();
  const productId = Number(params.id);
  const product = products.find((p) => p.id === productId);
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const productReviews = reviews[productId] ?? [];
  const wishlisted = isWishlisted(productId);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-20 text-center">
        <p className="font-serif text-2xl text-foreground/50 mb-6">Product not found</p>
        <Link href="/" className="font-sans text-xs tracking-[0.2em] uppercase border-b border-foreground/20 pb-0.5 hover:text-primary hover:border-primary transition-all duration-500">
          Return to Collection
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background pt-20" data-testid="product-detail-page">
      {/* Breadcrumb */}
      <div className="px-8 md:px-14 py-6 border-b border-border">
        <div className="max-w-7xl mx-auto flex items-center gap-2 font-sans text-[10px] tracking-[0.16em] uppercase text-foreground/35">
          <Link href="/" className="hover:text-primary transition-colors duration-400">Home</Link>
          <span>/</span>
          <Link href={`/collections/${product.category === "Singing Bowls" ? "singing-bowls" : product.category === "Pashmina Scarves" ? "pashmina-scarves" : "thangkas"}`}
            className="hover:text-primary transition-colors duration-400">{product.category}</Link>
          <span>/</span>
          <span className="text-foreground/60">{product.name}</span>
        </div>
      </div>

      {/* Product layout */}
      <div className="max-w-7xl mx-auto px-8 md:px-14 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <div
              className="relative aspect-[4/5] overflow-hidden bg-secondary cursor-zoom-in group"
              onMouseEnter={() => setZoomed(true)}
              onMouseLeave={() => setZoomed(false)}
              data-testid="product-image-container"
            >
              <img
                src={product.image}
                alt={product.name}
                className={`w-full h-full object-cover transition-transform duration-[1400ms] ease-in-out ${zoomed ? "scale-110" : "scale-100"}`}
                data-testid="product-image"
              />
              <div className={`absolute inset-0 bg-foreground/3 transition-opacity duration-700 ${zoomed ? "opacity-100" : "opacity-0"}`} />
              <div className="absolute bottom-5 right-5 font-sans text-[8px] tracking-[0.2em] uppercase text-foreground/30 bg-background/70 px-2.5 py-1.5">
                Hover to zoom
              </div>
            </div>
          </motion.div>

          {/* Right: Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
            className="flex flex-col"
          >
            {/* Category + rating */}
            <div className="flex items-center justify-between mb-4">
              <p className="font-sans text-[10px] tracking-[0.28em] uppercase text-primary/60">{product.category}</p>
              <div className="flex items-center gap-2">
                <Stars rating={product.rating} size="md" />
                <span className="font-sans text-xs text-foreground/40">({product.reviewCount})</span>
              </div>
            </div>

            <h1 className="font-serif font-light text-foreground mb-1" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }} data-testid="product-name">
              {product.name}
            </h1>
            <p className="font-sans text-[11px] tracking-[0.18em] uppercase text-foreground/40 mb-6" data-testid="product-subtitle">{product.subtitle}</p>

            <div className="w-8 h-px bg-primary/30 mb-8" />

            {/* Price + stock */}
            <div className="flex items-baseline gap-6 mb-8">
              <p className="font-serif text-3xl text-foreground" data-testid="product-price">{product.priceDisplay}</p>
              {product.stock <= 3 ? (
                <span className="font-sans text-[10px] tracking-[0.16em] uppercase text-primary/70" data-testid="product-stock">
                  {product.stock === 1 ? "Last piece available" : `Only ${product.stock} remaining`}
                </span>
              ) : (
                <span className="font-sans text-[10px] tracking-[0.16em] uppercase text-foreground/35" data-testid="product-stock">In stock</span>
              )}
            </div>

            <p className="font-serif text-base leading-loose text-foreground/60 mb-10" data-testid="product-description">{product.description}</p>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-foreground/40 w-20">Quantity</p>
              <div className="flex items-center border border-border">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  data-testid="button-qty-decrease"
                  className="w-10 h-10 flex items-center justify-center text-foreground/45 hover:text-primary transition-colors duration-400"
                >
                  <Minus className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
                <span className="w-12 text-center font-sans text-sm text-foreground" data-testid="product-quantity">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  data-testid="button-qty-increase"
                  className="w-10 h-10 flex items-center justify-center text-foreground/45 hover:text-primary transition-colors duration-400"
                >
                  <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-12">
              <button
                onClick={() => addToCart(product, quantity)}
                data-testid="button-add-to-cart"
                className="flex-1 font-sans text-[11px] tracking-[0.24em] uppercase bg-primary text-primary-foreground py-4 hover:bg-primary/88 transition-all duration-700 ease-in-out"
              >
                Add to Cart
              </button>
              <button
                onClick={() => toggleWishlist(product)}
                data-testid="button-wishlist"
                className={`flex items-center justify-center gap-2 px-6 py-4 border font-sans text-[11px] tracking-[0.24em] uppercase transition-all duration-700 ease-in-out ${
                  wishlisted
                    ? "border-primary bg-primary/8 text-primary"
                    : "border-border text-foreground/50 hover:border-primary hover:text-primary"
                }`}
              >
                <Heart className={`w-4 h-4 ${wishlisted ? "fill-primary" : ""}`} strokeWidth={1.5} />
                {wishlisted ? "Saved" : "Wishlist"}
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-4 py-8 border-t border-b border-border mb-10">
              {[
                { icon: Truck, label: "Free Shipping", sub: "On orders over $200" },
                { icon: Shield, label: "Authenticated", sub: "Certificate included" },
                { icon: RefreshCw, label: "Free Returns", sub: "Within 30 days" },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex flex-col items-center text-center gap-2">
                  <Icon className="w-4 h-4 text-primary/50" strokeWidth={1.5} />
                  <p className="font-sans text-[9px] tracking-[0.16em] uppercase text-foreground/55">{label}</p>
                  <p className="font-sans text-[9px] text-foreground/30">{sub}</p>
                </div>
              ))}
            </div>

            {/* Product details */}
            <div className="mb-8">
              <p className="font-sans text-[10px] tracking-[0.26em] uppercase text-foreground/35 mb-5">Details</p>
              <ul className="flex flex-col gap-3">
                {product.details.map((d, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-px h-3 bg-primary/30 mt-1.5 flex-shrink-0" />
                    <span className="font-serif text-sm text-foreground/60 leading-relaxed">{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Meta */}
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: "Origin", value: product.origin },
                { label: "Material", value: product.material },
                { label: "Care", value: product.care },
              ].map(({ label, value }) => (
                <div key={label} className={label === "Care" ? "col-span-2" : ""}>
                  <p className="font-sans text-[9px] tracking-[0.22em] uppercase text-foreground/28 mb-1.5">{label}</p>
                  <p className="font-serif text-sm text-foreground/55">{value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Reviews */}
        <section className="mt-32 pt-16 border-t border-border" data-testid="reviews-section">
          <div className="mb-14">
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-primary/60 mb-4">Customer Reviews</p>
            <div className="flex items-baseline gap-6">
              <h2 className="font-serif font-light text-3xl md:text-5xl text-foreground">
                {product.rating.toFixed(1)}<span className="text-foreground/20 text-2xl ml-1">/5</span>
              </h2>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Stars rating={product.rating} size="md" />
                </div>
                <p className="font-sans text-xs text-foreground/35">Based on {product.reviewCount} reviews</p>
              </div>
            </div>
            <div className="mt-5 w-10 h-px bg-primary/30" />
          </div>

          {productReviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {productReviews.map((review, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.7, ease: "easeOut" }}
                  className="bg-secondary p-8"
                  data-testid={`review-${i}`}
                >
                  <Stars rating={review.rating} />
                  <p className="font-serif text-base italic leading-relaxed text-foreground/65 mt-5 mb-6">"{review.text}"</p>
                  <div className="border-t border-border/50 pt-5">
                    <p className="font-serif text-sm text-foreground">{review.name}</p>
                    <p className="font-sans text-[9px] tracking-[0.15em] uppercase text-foreground/30 mt-0.5">{review.location} · {review.date}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="font-serif text-base italic text-foreground/40">No reviews yet — be the first to share your experience.</p>
          )}
        </section>

        {/* Related products */}
        <section className="mt-32 pt-16 border-t border-border">
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-primary/60 mb-14">You May Also Appreciate</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
            {products.filter((p) => p.id !== productId).slice(0, 3).map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.8, ease: "easeOut" }}
                className="group"
                data-testid={`related-product-${p.id}`}
              >
                <Link href={`/product/${p.id}`} className="block aspect-[3/4] overflow-hidden bg-secondary mb-5">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover scale-100 group-hover:scale-[1.04] transition-transform duration-[1100ms] ease-in-out" />
                </Link>
                <div className="flex justify-between items-baseline mb-1">
                  <Link href={`/product/${p.id}`}>
                    <p className="font-serif text-base text-foreground group-hover:text-primary transition-colors duration-700 cursor-pointer">{p.name}</p>
                  </Link>
                  <span className="font-serif text-sm text-primary/75">{p.priceDisplay}</span>
                </div>
                <p className="font-sans text-[9px] tracking-[0.14em] uppercase text-foreground/35">{p.subtitle}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
