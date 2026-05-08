import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { X, Heart } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function WishlistModal() {
  const { wishlistOpen, closeWishlist, wishlist, toggleWishlist, addToCart } = useStore();

  return (
    <AnimatePresence>
      {wishlistOpen && (
        <>
          <motion.div
            key="wishlist-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[70] bg-foreground/15"
            onClick={closeWishlist}
          />
          <motion.div
            key="wishlist-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed right-0 top-0 bottom-0 z-[71] w-full max-w-md bg-background shadow-2xl flex flex-col"
            data-testid="wishlist-drawer"
          >
            <div className="flex justify-between items-center px-8 py-6 border-b border-border flex-shrink-0">
              <div>
                <h2 className="font-serif text-xl text-foreground">Wishlist</h2>
                {wishlist.length > 0 && (
                  <p className="font-sans text-[10px] tracking-[0.15em] uppercase text-foreground/40 mt-0.5">
                    {wishlist.length} saved piece{wishlist.length !== 1 ? "s" : ""}
                  </p>
                )}
              </div>
              <button onClick={closeWishlist} data-testid="button-close-wishlist" className="text-foreground/40 hover:text-foreground transition-colors duration-400">
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4">
              {wishlist.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-6 px-8 text-center">
                  <Heart className="w-10 h-10 text-foreground/15" strokeWidth={1} />
                  <div>
                    <p className="font-serif text-lg text-foreground/50 mb-2">No saved pieces yet</p>
                    <p className="font-sans text-xs text-foreground/35 tracking-wide">Save pieces you love and return to them at any time.</p>
                  </div>
                  <button
                    onClick={closeWishlist}
                    className="font-sans text-xs tracking-[0.2em] uppercase border-b border-foreground/25 pb-0.5 text-foreground/50 hover:text-primary hover:border-primary transition-all duration-500"
                  >
                    Explore Collection
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-border">
                  {wishlist.map((product) => (
                    <li key={product.id} className="px-8 py-6 flex gap-5" data-testid={`wishlist-item-${product.id}`}>
                      <Link href={`/product/${product.id}`} onClick={closeWishlist}>
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-16 h-20 object-cover bg-secondary flex-shrink-0 cursor-pointer"
                        />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-1">
                          <Link href={`/product/${product.id}`} onClick={closeWishlist} className="cursor-pointer">
                            <p className="font-serif text-base text-foreground hover:text-primary transition-colors duration-400 leading-tight">{product.name}</p>
                          </Link>
                          <button
                            onClick={() => toggleWishlist(product)}
                            data-testid={`button-remove-wishlist-${product.id}`}
                            className="text-foreground/25 hover:text-foreground/60 transition-colors duration-300 ml-2 flex-shrink-0"
                          >
                            <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                          </button>
                        </div>
                        <p className="font-sans text-[10px] tracking-[0.1em] uppercase text-foreground/40 mb-1">{product.category}</p>
                        <p className="font-serif text-sm text-primary/80 mb-5">{product.priceDisplay}</p>
                        <button
                          onClick={() => { addToCart(product); closeWishlist(); }}
                          data-testid={`button-wishlist-add-cart-${product.id}`}
                          className="font-sans text-[10px] tracking-[0.18em] uppercase border border-primary text-primary px-4 py-2 hover:bg-primary hover:text-primary-foreground transition-all duration-700 ease-in-out"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
