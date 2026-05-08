import React, { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Shield, Check, Truck, RefreshCw } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function Checkout() {
  const { cartItems, cartTotal } = useStore();
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    address: "", city: "", country: "United Kingdom", zip: "",
    cardNumber: "", cardName: "", expiry: "", cvc: "",
  });
  const [placed, setPlaced] = useState(false);
  const [loading, setLoading] = useState(false);
  const [orderNumber] = useState(() => `EE-${Math.floor(100000 + Math.random() * 900000)}`);

  const shipping = cartTotal >= 200 ? 0 : 25;
  const duties = Math.round(cartTotal * 0.04);
  const orderTotal = cartTotal + shipping + duties;

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setPlaced(true); }, 1800);
  };

  if (placed) {
    return (
      <main className="min-h-screen bg-background pt-20 flex items-center justify-center px-8" data-testid="checkout-success">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center max-w-md"
        >
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-8">
            <Check className="w-7 h-7 text-primary" strokeWidth={1.5} />
          </div>
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-primary/60 mb-4">Order Confirmed</p>
          <h1 className="font-serif font-light text-3xl text-foreground mb-6">
            Thank you, {form.firstName || "dear patron"}.
          </h1>
          <div className="w-8 h-px bg-primary/30 mx-auto mb-8" />
          <p className="font-serif text-base italic text-foreground/55 leading-loose mb-3">
            Your collection is being carefully prepared and will be dispatched within 2–3 business days.
            A confirmation has been sent to {form.email || "your email"}.
          </p>
          <p className="font-sans text-[10px] tracking-[0.15em] uppercase text-foreground/30 mb-12">
            Order {orderNumber}
          </p>
          <Link
            href="/"
            className="inline-block font-sans text-[10px] tracking-[0.25em] uppercase border-b border-foreground/20 pb-0.5 text-foreground/45 hover:text-primary hover:border-primary transition-all duration-700"
          >
            Continue Exploring
          </Link>
        </motion.div>
      </main>
    );
  }

  const inputClass = "w-full bg-transparent border-b border-border py-3 font-sans text-sm text-foreground placeholder:text-foreground/28 outline-none focus:border-primary transition-colors duration-500 tracking-wide";
  const labelClass = "font-sans text-[9px] tracking-[0.24em] uppercase text-foreground/35 block mb-1.5";

  return (
    <main className="min-h-screen bg-background pt-20 pb-24" data-testid="checkout-page">
      <div className="max-w-6xl mx-auto px-8 md:px-14">
        {/* Header */}
        <div className="py-12 border-b border-border mb-14">
          <Link
            href="/"
            className="font-sans text-[10px] tracking-[0.2em] uppercase text-foreground/35 hover:text-primary transition-colors duration-500 mb-6 block"
          >
            Return to Collection
          </Link>
          <h1 className="font-serif font-light text-foreground" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Checkout
          </h1>
          <p className="font-sans text-[10px] text-foreground/30 tracking-wide mt-2 flex items-center gap-2">
            <Shield className="w-3 h-3" strokeWidth={1.5} />
            Secure · Encrypted · Trusted
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-16 lg:gap-20">

            {/* Left: Form */}
            <div className="flex flex-col gap-14">

              {/* Contact */}
              <div>
                <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-primary/60 mb-8">Contact Information</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label className={labelClass}>First Name</label>
                    <input required value={form.firstName} onChange={set("firstName")} className={inputClass} placeholder="Margaret" data-testid="input-first-name" />
                  </div>
                  <div>
                    <label className={labelClass}>Last Name</label>
                    <input required value={form.lastName} onChange={set("lastName")} className={inputClass} placeholder="Langley" data-testid="input-last-name" />
                  </div>
                  <div>
                    <label className={labelClass}>Email Address</label>
                    <input required type="email" value={form.email} onChange={set("email")} className={inputClass} placeholder="margaret@example.com" data-testid="input-email" />
                  </div>
                  <div>
                    <label className={labelClass}>Phone (optional)</label>
                    <input value={form.phone} onChange={set("phone")} className={inputClass} placeholder="+44 7700 000000" data-testid="input-phone" />
                  </div>
                </div>
              </div>

              {/* Shipping */}
              <div>
                <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-primary/60 mb-8">Shipping Address</p>
                <div className="flex flex-col gap-8">
                  <div>
                    <label className={labelClass}>Street Address</label>
                    <input required value={form.address} onChange={set("address")} className={inputClass} placeholder="15 Mayfair Crescent, Apt 3" data-testid="input-address" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                    <div>
                      <label className={labelClass}>City</label>
                      <input required value={form.city} onChange={set("city")} className={inputClass} placeholder="London" data-testid="input-city" />
                    </div>
                    <div>
                      <label className={labelClass}>Country</label>
                      <select required value={form.country} onChange={set("country")} className={inputClass} data-testid="input-country">
                        {["United Kingdom", "United States", "France", "Germany", "Switzerland", "Australia", "Japan", "Nepal", "Other"].map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Postal Code</label>
                      <input required value={form.zip} onChange={set("zip")} className={inputClass} placeholder="W1K 1AB" data-testid="input-zip" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div>
                <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-primary/60 mb-8">Payment Details</p>
                <div className="flex flex-col gap-8">
                  <div>
                    <label className={labelClass}>Name on Card</label>
                    <input required value={form.cardName} onChange={set("cardName")} className={inputClass} placeholder="Margaret Langley" data-testid="input-card-name" />
                  </div>
                  <div>
                    <label className={labelClass}>Card Number</label>
                    <input required value={form.cardNumber} onChange={set("cardNumber")} className={inputClass} placeholder="4242  4242  4242  4242" maxLength={19} data-testid="input-card-number" />
                  </div>
                  <div className="grid grid-cols-2 gap-8">
                    <div>
                      <label className={labelClass}>Expiry Date</label>
                      <input required value={form.expiry} onChange={set("expiry")} className={inputClass} placeholder="MM / YY" maxLength={7} data-testid="input-expiry" />
                    </div>
                    <div>
                      <label className={labelClass}>Security Code</label>
                      <input required value={form.cvc} onChange={set("cvc")} className={inputClass} placeholder="CVC" maxLength={4} data-testid="input-cvc" />
                    </div>
                  </div>
                  <div className="flex items-center gap-3 py-4 px-5 bg-secondary">
                    <Shield className="w-4 h-4 text-primary/40 flex-shrink-0" strokeWidth={1.5} />
                    <p className="font-sans text-[10px] text-foreground/40 tracking-wide">
                      Your payment is secured with 256-bit SSL encryption.
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || cartItems.length === 0}
                data-testid="button-place-order"
                className="w-full font-sans text-[11px] tracking-[0.26em] uppercase bg-primary text-primary-foreground py-5 hover:bg-primary/88 transition-all duration-700 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Placing Order…" : "Place Order"}
              </button>
            </div>

            {/* Right: Order summary */}
            <div className="lg:sticky lg:top-28 self-start">
              <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-primary/60 mb-8">Order Summary</p>

              {cartItems.length === 0 ? (
                <div className="bg-secondary p-8 text-center">
                  <p className="font-serif text-base text-foreground/40 italic">Your cart is empty.</p>
                  <Link
                    href="/"
                    className="inline-block mt-4 font-sans text-[10px] tracking-[0.2em] uppercase text-foreground/40 border-b border-foreground/18 pb-0.5 hover:text-primary transition-all duration-500"
                  >
                    Explore Collection
                  </Link>
                </div>
              ) : (
                <div className="bg-secondary">
                  <ul className="divide-y divide-border/50">
                    {cartItems.map(({ product, quantity }) => (
                      <li key={product.id} className="flex gap-4 p-5" data-testid={`order-item-${product.id}`}>
                        <div className="relative flex-shrink-0">
                          <img src={product.image} alt={product.name} className="w-14 object-cover bg-card" style={{ height: 72 }} />
                          <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-foreground/25 text-background text-[9px] flex items-center justify-center font-sans font-semibold">
                            {quantity}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-serif text-sm text-foreground leading-tight">{product.name}</p>
                          <p className="font-sans text-[9px] tracking-[0.12em] uppercase text-foreground/35 mt-0.5">{product.subtitle}</p>
                          <p className="font-serif text-sm text-primary/75 mt-2">
                            ${(product.price * quantity).toLocaleString()}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="p-5 border-t border-border/50 flex flex-col gap-3">
                    <div className="flex justify-between font-sans text-xs text-foreground/45">
                      <span>Subtotal</span>
                      <span>${cartTotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between font-sans text-xs text-foreground/45">
                      <span>Shipping</span>
                      <span>{shipping === 0 ? "Complimentary" : `$${shipping}`}</span>
                    </div>
                    <div className="flex justify-between font-sans text-xs text-foreground/45">
                      <span>Estimated Duties</span>
                      <span>${duties}</span>
                    </div>
                    <div className="border-t border-border/50 pt-3 flex justify-between items-baseline">
                      <span className="font-sans text-[10px] tracking-[0.18em] uppercase text-foreground/45">Total</span>
                      <span className="font-serif text-xl text-foreground" data-testid="checkout-total">
                        ${orderTotal.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3.5">
                {[
                  { Icon: Truck, t: "Free shipping on orders over $200" },
                  { Icon: Shield, t: "Authenticity guaranteed on every piece" },
                  { Icon: RefreshCw, t: "Complimentary returns within 30 days" },
                ].map(({ Icon, t }) => (
                  <div key={t} className="flex items-start gap-3">
                    <Icon className="w-3.5 h-3.5 text-primary/40 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                    <p className="font-sans text-[10px] text-foreground/35 tracking-wide">{t}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
