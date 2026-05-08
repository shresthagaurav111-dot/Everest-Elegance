import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function CartDrawer() {
  const { cartOpen, closeCart, cartItems, cartTotal, removeFromCart, updateQuantity } = useStore();

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[70] bg-foreground/15"
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.div
            key="cart-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed right-0 top-0 bottom-0 z-[71] w-full max-w-md bg-background shadow-2xl flex flex-col"
            data-testid="cart-drawer"
          >
            {/* Header */}
            <div className="flex justify-between items-center px-8 py-6 border-b border-border flex-shrink-0">
              <div>
                <h2 className="font-serif text-xl text-foreground">Your Cart</h2>
                {cartItems.length > 0 && (
                  <p className="font-sans text-[10px] tracking-[0.15em] uppercase text-foreground/40 mt-0.5">
                    {cartItems.reduce((s, i) => s + i.quantity, 0)} item{cartItems.reduce((s, i) => s + i.quantity, 0) !== 1 ? "s" : ""}
                  </p>
                )}
              </div>
              <button onClick={closeCart} data-testid="button-close-cart" className="text-foreground/40 hover:text-foreground transition-colors duration-400">
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto py-4">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-6 px-8 text-center">
                  <ShoppingBag className="w-10 h-10 text-foreground/15" strokeWidth={1} />
                  <div>
                    <p className="font-serif text-lg text-foreground/50 mb-2">Your cart is empty</p>
                    <p className="font-sans text-xs text-foreground/35 tracking-wide">Discover our collection of Himalayan artifacts.</p>
                  </div>
                  <button
                    onClick={closeCart}
                    className="font-sans text-xs tracking-[0.2em] uppercase border-b border-foreground/25 pb-0.5 text-foreground/50 hover:text-primary hover:border-primary transition-all duration-500"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-border">
                  {cartItems.map(({ product, quantity }) => (
                    <li key={product.id} className="px-8 py-6 flex gap-5" data-testid={`cart-item-${product.id}`}>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-16 h-20 object-cover bg-secondary flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-1">
                          <div>
                            <p className="font-serif text-base text-foreground leading-tight">{product.name}</p>
                            <p className="font-sans text-[10px] tracking-[0.1em] uppercase text-foreground/40 mt-0.5">{product.category}</p>
                          </div>
                          <button
                            onClick={() => removeFromCart(product.id)}
                            data-testid={`button-remove-${product.id}`}
                            className="text-foreground/25 hover:text-foreground/60 transition-colors duration-300 ml-2 flex-shrink-0"
                          >
                            <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                          </button>
                        </div>

                        <p className="font-serif text-sm text-primary/80 mb-4">{product.priceDisplay}</p>

                        {/* Quantity */}
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            data-testid={`button-decrease-${product.id}`}
                            className="w-6 h-6 border border-border flex items-center justify-center text-foreground/50 hover:border-primary hover:text-primary transition-all duration-400"
                          >
                            <Minus className="w-3 h-3" strokeWidth={1.5} />
                          </button>
                          <span className="font-sans text-sm text-foreground w-6 text-center" data-testid={`quantity-${product.id}`}>{quantity}</span>
                          <button
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            data-testid={`button-increase-${product.id}`}
                            className="w-6 h-6 border border-border flex items-center justify-center text-foreground/50 hover:border-primary hover:text-primary transition-all duration-400"
                          >
                            <Plus className="w-3 h-3" strokeWidth={1.5} />
                          </button>
                          <span className="font-sans text-xs text-foreground/35 ml-2">
                            {quantity > 1 ? `$${(product.price * quantity).toLocaleString()}` : ""}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="border-t border-border px-8 py-7 flex-shrink-0">
                <div className="flex justify-between items-baseline mb-1">
                  <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-foreground/45">Subtotal</span>
                  <span className="font-serif text-xl text-foreground" data-testid="cart-total">
                    ${cartTotal.toLocaleString()}
                  </span>
                </div>
                <p className="font-sans text-[10px] text-foreground/30 tracking-wide mb-7">
                  Shipping and duties calculated at checkout.
                </p>
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  data-testid="button-checkout"
                  className="block w-full text-center font-sans text-xs tracking-[0.22em] uppercase bg-primary text-primary-foreground py-4 hover:bg-primary/90 transition-all duration-700 ease-in-out"
                >
                  Proceed to Checkout
                </Link>
                <button
                  onClick={closeCart}
                  className="block w-full text-center font-sans text-[10px] tracking-[0.18em] uppercase text-foreground/35 hover:text-foreground/60 transition-colors duration-500 mt-4"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
