import React, { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { RefreshCw, ShoppingBag, MessageCircle, Banknote, Trash2 } from "lucide-react";

interface OrderItem {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
  total: number;
}

interface Order {
  id: string;
  date: string;
  status: string;
  method: "whatsapp" | "cod";
  customer: {
    name: string;
    phone: string;
    address: string;
    city: string;
    country: string;
    zip?: string;
  };
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
}

const STATUS_COLORS: Record<string, string> = {
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  Confirmed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Shipped: "bg-sky-50 text-sky-700 border-sky-200",
  Delivered: "bg-stone-100 text-stone-600 border-stone-200",
  Cancelled: "bg-rose-50 text-rose-700 border-rose-200",
};

const STATUS_OPTIONS = ["Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"];

function loadOrders(): Order[] {
  try {
    return JSON.parse(localStorage.getItem("everest_orders") ?? "[]");
  } catch {
    return [];
  }
}

function saveOrders(orders: Order[]) {
  localStorage.setItem("everest_orders", JSON.stringify(orders));
}

export default function Admin() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    setOrders(loadOrders());
  }, []);

  const refresh = () => setOrders(loadOrders());

  const updateStatus = (orderId: string, status: string) => {
    const updated = orders.map((o) =>
      o.id === orderId ? { ...o, status } : o
    );
    setOrders(updated);
    saveOrders(updated);
  };

  const deleteOrder = (orderId: string) => {
    const updated = orders.filter((o) => o.id !== orderId);
    setOrders(updated);
    saveOrders(updated);
  };

  const totalRevenue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((s, o) => s + o.total, 0);

  return (
    <main className="min-h-screen bg-background pt-20 pb-24" data-testid="admin-page">
      {/* Header */}
      <div className="border-b border-border bg-secondary">
        <div className="max-w-7xl mx-auto px-8 md:px-14 py-10">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
            <div>
              <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-primary/60 mb-3">
                Everest Emporium
              </p>
              <h1
                className="font-serif font-light text-foreground"
                style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}
              >
                Orders Dashboard
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={refresh}
                data-testid="button-refresh"
                className="flex items-center gap-2 font-sans text-[10px] tracking-[0.2em] uppercase text-foreground/40 hover:text-primary transition-colors duration-500"
              >
                <RefreshCw className="w-3.5 h-3.5" strokeWidth={1.5} />
                Refresh
              </button>
              <Link
                href="/"
                className="font-sans text-[10px] tracking-[0.2em] uppercase text-foreground/35 border-b border-foreground/18 pb-0.5 hover:text-primary hover:border-primary transition-all duration-500"
              >
                Back to Store
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10">
            {[
              { label: "Total Orders", value: orders.length },
              { label: "Pending", value: orders.filter((o) => o.status === "Pending").length },
              { label: "Delivered", value: orders.filter((o) => o.status === "Delivered").length },
              { label: "Revenue", value: `$${totalRevenue.toLocaleString()}` },
            ].map(({ label, value }) => (
              <div key={label} className="bg-background p-5 border border-border">
                <p className="font-sans text-[9px] tracking-[0.22em] uppercase text-foreground/30 mb-2">
                  {label}
                </p>
                <p className="font-serif text-2xl text-foreground">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Orders */}
      <div className="max-w-7xl mx-auto px-8 md:px-14 py-14">
        {orders.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center justify-center py-32 text-center"
            data-testid="admin-empty"
          >
            <ShoppingBag className="w-10 h-10 text-foreground/12 mb-6" strokeWidth={1} />
            <p className="font-serif text-xl text-foreground/40 mb-2">No orders yet</p>
            <p className="font-sans text-xs text-foreground/25 tracking-wide">
              Orders placed via WhatsApp or COD will appear here.
            </p>
          </motion.div>
        ) : (
          <div className="flex flex-col gap-3">
            {/* Table header (desktop) */}
            <div className="hidden lg:grid grid-cols-[130px_1fr_140px_90px_110px_100px_44px] gap-4 px-6 py-3 font-sans text-[9px] tracking-[0.22em] uppercase text-foreground/30 border-b border-border">
              <span>Order ID</span>
              <span>Customer</span>
              <span>Items</span>
              <span>Total</span>
              <span>Method</span>
              <span>Status</span>
              <span />
            </div>

            {orders.map((order, i) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04, duration: 0.5, ease: "easeOut" }}
                className="border border-border bg-background"
                data-testid={`order-row-${order.id}`}
              >
                {/* Main row */}
                <button
                  onClick={() =>
                    setExpanded(expanded === order.id ? null : order.id)
                  }
                  className="w-full text-left"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-[130px_1fr_140px_90px_110px_100px_44px] gap-4 px-6 py-5 items-center hover:bg-secondary/50 transition-colors duration-300">
                    {/* Order ID */}
                    <div>
                      <p className="font-sans text-xs text-foreground/70 font-medium">
                        {order.id}
                      </p>
                      <p className="font-sans text-[9px] text-foreground/30 mt-0.5">
                        {new Date(order.date).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>

                    {/* Customer */}
                    <div>
                      <p className="font-serif text-sm text-foreground">{order.customer.name}</p>
                      <p className="font-sans text-[10px] text-foreground/35 mt-0.5">
                        {order.customer.phone}
                      </p>
                      <p className="font-sans text-[10px] text-foreground/30 mt-0.5 hidden lg:block">
                        {order.customer.city}, {order.customer.country}
                      </p>
                    </div>

                    {/* Items summary */}
                    <div>
                      <p className="font-sans text-xs text-foreground/55">
                        {order.items.length} item{order.items.length !== 1 ? "s" : ""}
                      </p>
                      <p className="font-sans text-[10px] text-foreground/30 mt-0.5 hidden lg:block leading-snug">
                        {order.items.map((it) => it.name).join(", ")}
                      </p>
                    </div>

                    {/* Total */}
                    <p className="font-serif text-base text-foreground">
                      ${order.total.toLocaleString()}
                    </p>

                    {/* Method */}
                    <div className="flex items-center gap-2">
                      {order.method === "whatsapp" ? (
                        <>
                          <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" strokeWidth={1.5} />
                          <span className="font-sans text-[10px] text-foreground/45 hidden lg:inline">WhatsApp</span>
                        </>
                      ) : (
                        <>
                          <Banknote className="w-3.5 h-3.5 text-primary/60" strokeWidth={1.5} />
                          <span className="font-sans text-[10px] text-foreground/45 hidden lg:inline">COD</span>
                        </>
                      )}
                    </div>

                    {/* Status */}
                    <div onClick={(e) => e.stopPropagation()}>
                      <select
                        value={order.status}
                        onChange={(e) => updateStatus(order.id, e.target.value)}
                        data-testid={`select-status-${order.id}`}
                        className={`font-sans text-[9px] tracking-[0.12em] uppercase px-2 py-1 border rounded-sm cursor-pointer outline-none bg-transparent transition-colors duration-300 ${STATUS_COLORS[order.status] ?? STATUS_COLORS.Pending}`}
                      >
                        {STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s} className="bg-background text-foreground">{s}</option>
                        ))}
                      </select>
                    </div>

                    {/* Delete */}
                    <div onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => deleteOrder(order.id)}
                        data-testid={`button-delete-${order.id}`}
                        className="text-foreground/20 hover:text-rose-400 transition-colors duration-400 p-1"
                        title="Delete order"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </button>

                {/* Expanded detail */}
                {expanded === order.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="border-t border-border px-6 py-6 bg-secondary"
                    data-testid={`order-detail-${order.id}`}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      {/* Customer info */}
                      <div>
                        <p className="font-sans text-[9px] tracking-[0.24em] uppercase text-foreground/30 mb-4">
                          Customer Details
                        </p>
                        <div className="flex flex-col gap-2.5">
                          {[
                            { label: "Name", value: order.customer.name },
                            { label: "Phone", value: order.customer.phone },
                            {
                              label: "Address",
                              value: `${order.customer.address}, ${order.customer.city}${order.customer.zip ? ` ${order.customer.zip}` : ""}, ${order.customer.country}`,
                            },
                          ].map(({ label, value }) => (
                            <div key={label} className="flex gap-4">
                              <span className="font-sans text-[10px] tracking-[0.14em] uppercase text-foreground/30 w-16 flex-shrink-0 pt-px">
                                {label}
                              </span>
                              <span className="font-serif text-sm text-foreground/65">{value}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Items */}
                      <div>
                        <p className="font-sans text-[9px] tracking-[0.24em] uppercase text-foreground/30 mb-4">
                          Items Ordered
                        </p>
                        <ul className="flex flex-col gap-3">
                          {order.items.map((item) => (
                            <li
                              key={item.id}
                              className="flex justify-between items-baseline"
                            >
                              <div>
                                <span className="font-serif text-sm text-foreground/70">
                                  {item.name}
                                </span>
                                <span className="font-sans text-[10px] text-foreground/30 ml-2">
                                  ×{item.quantity}
                                </span>
                              </div>
                              <span className="font-serif text-sm text-foreground/55">
                                ${item.total.toLocaleString()}
                              </span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-4 pt-4 border-t border-border/50 flex flex-col gap-1.5">
                          <div className="flex justify-between font-sans text-[10px] text-foreground/35">
                            <span>Subtotal</span>
                            <span>${order.subtotal.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between font-sans text-[10px] text-foreground/35">
                            <span>Shipping</span>
                            <span>{order.shipping === 0 ? "Free" : `$${order.shipping}`}</span>
                          </div>
                          <div className="flex justify-between font-serif text-sm text-foreground mt-1">
                            <span>Total</span>
                            <span>${order.total.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
