import React, { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "wouter";
import { ShoppingBag, Heart, Search, X, ChevronDown, Menu } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { categories } from "@/data/products";

const categorySlug: Record<string, string> = {
  "Singing Bowls": "singing-bowls",
  "Pashmina Scarves": "pashmina-scarves",
  "Thangkas": "thangkas",
};

export default function Navbar() {
  const [location] = useLocation();
  const isHome = location === "/";
  const { cartCount, openCart, wishlist, openWishlist, searchOpen, openSearch, closeSearch, searchQuery, setSearchQuery, searchResults } = useStore();
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const collectionsTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { scrollY } = useScroll();
  const navBg = useTransform(scrollY, [0, 60], isHome ? ["rgba(251,249,245,0)", "rgba(251,249,245,0.96)"] : ["rgba(251,249,245,0.96)", "rgba(251,249,245,0.96)"]);
  const navBorder = useTransform(scrollY, [0, 60], isHome ? ["rgba(180,160,135,0)", "rgba(180,160,135,0.22)"] : ["rgba(180,160,135,0.22)", "rgba(180,160,135,0.22)"]);
  const navBlur = useTransform(scrollY, [0, 60], isHome ? ["blur(0px)", "blur(14px)"] : ["blur(14px)", "blur(14px)"]);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  const handleCollectionsEnter = () => {
    if (collectionsTimeout.current) clearTimeout(collectionsTimeout.current);
    setCollectionsOpen(true);
  };
  const handleCollectionsLeave = () => {
    collectionsTimeout.current = setTimeout(() => setCollectionsOpen(false), 180);
  };

  return (
    <>
      <motion.nav
        style={{ backgroundColor: navBg, backdropFilter: navBlur, borderBottomColor: navBorder }}
        className="fixed top-0 left-0 right-0 z-50 border-b"
        data-testid="nav-bar"
      >
        {/* Search overlay row */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="overflow-hidden bg-background border-b border-border"
            >
              <div className="max-w-3xl mx-auto px-8 py-4 flex items-center gap-4">
                <Search className="w-4 h-4 text-foreground/40 flex-shrink-0" strokeWidth={1.5} />
                <input
                  ref={searchRef}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, category…"
                  data-testid="input-search"
                  className="flex-1 bg-transparent font-sans text-sm text-foreground placeholder:text-foreground/30 outline-none tracking-wide"
                />
                <button onClick={closeSearch} className="text-foreground/40 hover:text-foreground transition-colors duration-300" data-testid="button-close-search">
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
              {/* Suggestions */}
              {searchQuery.length >= 2 && (
                <div className="max-w-3xl mx-auto px-8 pb-4">
                  {searchResults.length === 0 ? (
                    <p className="font-sans text-xs text-foreground/35 tracking-wide py-2">No results for "{searchQuery}"</p>
                  ) : (
                    <div className="flex flex-col gap-1">
                      {searchResults.map((p) => (
                        <Link
                          key={p.id}
                          href={`/product/${p.id}`}
                          onClick={closeSearch}
                          data-testid={`search-result-${p.id}`}
                          className="flex items-center gap-4 py-2 group cursor-pointer"
                        >
                          <img src={p.image} alt={p.name} className="w-10 h-12 object-cover bg-secondary" />
                          <div>
                            <p className="font-serif text-sm text-foreground group-hover:text-primary transition-colors duration-300">{p.name}</p>
                            <p className="font-sans text-[10px] tracking-[0.12em] uppercase text-foreground/40">{p.category} · {p.priceDisplay}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main row */}
        <div className="px-8 md:px-14 py-4 flex justify-between items-center">
          {/* Logo */}
          <Link href="/" data-testid="link-logo" className="font-serif text-lg tracking-[0.22em] text-foreground hover:text-primary transition-colors duration-500 flex-shrink-0">
            EVEREST EMPORIUM
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-9 text-[11px] font-sans tracking-[0.18em] uppercase text-foreground/60">
            {/* Collections dropdown */}
            <div
              className="relative"
              onMouseEnter={handleCollectionsEnter}
              onMouseLeave={handleCollectionsLeave}
            >
              <button
                className="flex items-center gap-1 hover:text-primary transition-colors duration-400"
                data-testid="nav-collections"
              >
                Collections <ChevronDown className="w-3 h-3" strokeWidth={1.5} />
              </button>
              <AnimatePresence>
                {collectionsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-4 bg-background border border-border shadow-lg min-w-[180px] py-4"
                    onMouseEnter={handleCollectionsEnter}
                    onMouseLeave={handleCollectionsLeave}
                  >
                    {categories.map((cat) => (
                      <Link
                        key={cat}
                        href={`/collections/${categorySlug[cat]}`}
                        data-testid={`nav-category-${categorySlug[cat]}`}
                        className="block px-6 py-2.5 font-sans text-[10px] tracking-[0.18em] uppercase text-foreground/55 hover:text-primary hover:bg-secondary/50 transition-colors duration-400"
                      >
                        {cat}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/about" className="hover:text-primary transition-colors duration-400" data-testid="nav-about">Heritage</Link>
            <Link href="/about" className="hover:text-primary transition-colors duration-400" data-testid="nav-about-link">About</Link>
            <Link href="/contact" className="hover:text-primary transition-colors duration-400" data-testid="nav-contact">Contact</Link>
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-5">
            <button onClick={openSearch} aria-label="Search" data-testid="button-search" className="text-foreground/55 hover:text-primary transition-colors duration-500">
              <Search className="w-4.5 h-4.5" strokeWidth={1.5} />
            </button>

            <button onClick={openWishlist} aria-label="Wishlist" data-testid="button-wishlist" className="relative text-foreground/55 hover:text-primary transition-colors duration-500">
              <Heart className="w-4.5 h-4.5" strokeWidth={1.5} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-primary text-primary-foreground text-[8px] font-sans font-semibold flex items-center justify-center" data-testid="wishlist-count">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button onClick={openCart} aria-label="Cart" data-testid="button-cart" className="relative text-foreground/55 hover:text-primary transition-colors duration-500">
              <ShoppingBag className="w-4.5 h-4.5" strokeWidth={1.5} />
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  data-testid="cart-count"
                  className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-primary text-primary-foreground text-[8px] font-sans font-semibold flex items-center justify-center"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>

            {/* Mobile hamburger */}
            <button onClick={() => setMobileOpen(true)} className="md:hidden text-foreground/55 hover:text-primary transition-colors duration-500" data-testid="button-mobile-menu">
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[60] bg-foreground/20"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
              className="fixed right-0 top-0 bottom-0 z-[61] w-72 bg-background shadow-xl flex flex-col"
            >
              <div className="flex justify-between items-center px-8 py-6 border-b border-border">
                <span className="font-serif text-sm tracking-[0.2em]">MENU</span>
                <button onClick={() => setMobileOpen(false)} data-testid="button-close-mobile-menu">
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
              <nav className="flex flex-col px-8 py-8 gap-7">
                <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-foreground/35">Collections</p>
                {categories.map((cat) => (
                  <Link key={cat} href={`/collections/${categorySlug[cat]}`} onClick={() => setMobileOpen(false)}
                    className="font-serif text-lg text-foreground/70 hover:text-primary transition-colors duration-400">
                    {cat}
                  </Link>
                ))}
                <div className="border-t border-border pt-6 flex flex-col gap-5">
                  <Link href="/about" onClick={() => setMobileOpen(false)} className="font-sans text-xs tracking-[0.18em] uppercase text-foreground/55 hover:text-primary transition-colors duration-400">Heritage & About</Link>
                  <Link href="/contact" onClick={() => setMobileOpen(false)} className="font-sans text-xs tracking-[0.18em] uppercase text-foreground/55 hover:text-primary transition-colors duration-400">Contact</Link>
                  <Link href="/returns" onClick={() => setMobileOpen(false)} className="font-sans text-xs tracking-[0.18em] uppercase text-foreground/55 hover:text-primary transition-colors duration-400">Return Policy</Link>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
