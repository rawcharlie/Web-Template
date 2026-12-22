"use client";

import { useState } from "react";
import { Minus, Plus, Search, ShoppingBag, Trash2 } from "lucide-react";
import { Alert } from "@/components/feedback/alert";
import { MinimalFooter } from "@/components/navigation/minimal-footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";

export interface DemoProduct {
  id: string;
  name: string;
  category: "Workspace" | "Audio" | "Accessories";
  price: number;
  description: string;
  badge?: string;
}

// TODO (Step 1 - Load Real Catalog): Fetch products from your database or API
// (Next.js Server Component / Spring Boot `GET /api/products`) instead of this static list.
const PRODUCTS: DemoProduct[] = [
  {
    id: "desk-lamp",
    name: "Halo Desk Lamp",
    category: "Workspace",
    price: 89,
    description: "Adjustable aluminum task lamp with warm-to-cool dimmer dial.",
    badge: "Bestseller",
  },
  {
    id: "studio-headphones",
    name: "Arc Wireless Headphones",
    category: "Audio",
    price: 179,
    description: "Lightweight over-ear acoustics with 36-hour battery life.",
    badge: "New",
  },
  {
    id: "wool-desk-mat",
    name: "Felt Desk Mat",
    category: "Workspace",
    price: 45,
    description: "Soft merino-blend mat protecting wood desks from scratches.",
  },
  {
    id: "usb-hub",
    name: "Compact USB-C Dock",
    category: "Accessories",
    price: 64,
    description: "Seven-port travel dock supporting 4K display and fast charging.",
  },
  {
    id: "field-speaker",
    name: "Mono Desk Speaker",
    category: "Audio",
    price: 119,
    description: "Minimalist desktop speaker with balanced vocal clarity.",
  },
  {
    id: "cable-tray",
    name: "Modular Cable Tray",
    category: "Accessories",
    price: 38,
    description: "Under-desk steel organizer for clean, clutter-free setups.",
  },
];

const CATEGORIES = ["All", "Workspace", "Audio", "Accessories"] as const;

export function EcommerceStorefrontTemplate({
  storeName = "Atelier Goods",
}: {
  storeName?: string;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [selectedProduct, setSelectedProduct] = useState<DemoProduct | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [cart, setCart] = useState<Record<string, number>>({});

  const normalized = query.trim().toLowerCase();
  const filteredProducts = PRODUCTS.filter((product) => {
    if (category !== "All" && product.category !== category) return false;
    if (!normalized) return true;
    return (
      product.name.toLowerCase().includes(normalized) ||
      product.description.toLowerCase().includes(normalized)
    );
  });

  const addToCart = (id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    setCheckoutDone(false);
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => {
      const next = (prev[id] ?? 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const removeItem = (id: string) => {
    setCart((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  const cartEntries = Object.entries(cart)
    .map(([id, qty]) => {
      const product = PRODUCTS.find((item) => item.id === id);
      return product ? { product, qty } : null;
    })
    .filter((entry): entry is { product: DemoProduct; qty: number } => entry !== null);

  const totalItems = cartEntries.reduce((sum, entry) => sum + entry.qty, 0);
  const subtotal = cartEntries.reduce(
    (sum, entry) => sum + entry.product.price * entry.qty,
    0
  );

  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-surface-elevated/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <span className="text-base font-semibold tracking-tight">{storeName}</span>
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="hidden sm:inline-flex">
              Demo Storefront
            </Badge>
            <Button
              variant="outline"
              size="sm"
              leftIcon={<ShoppingBag className="h-4 w-4" />}
              onClick={() => setCartOpen(true)}
            >
              Cart ({totalItems})
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6">
        <div className="space-y-3">
          <Badge variant="primary">Demo Template · E-commerce Storefront</Badge>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Everyday objects for focused workspaces
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
            Interactive frontend storefront demonstrating filtering, search,
            product details, and cart state. Checkout is simulated — no real
            payments are processed.
          </p>
        </div>

        <div className="flex flex-col gap-4 rounded-xl border border-border bg-surface-elevated p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((entry) => (
              <button
                key={entry}
                type="button"
                aria-pressed={category === entry}
                onClick={() => setCategory(entry)}
                className={`rounded-full border px-3.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  category === entry
                    ? "border-primary bg-primary-muted text-primary"
                    : "border-border bg-surface text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {entry}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
              className="h-9 w-full rounded-lg border border-border bg-surface pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/25"
            />
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border-strong bg-surface p-10 text-center text-sm text-muted-foreground">
            No products matched your filters.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="flex flex-col overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-sm"
              >
                <div className="relative flex aspect-4/3 items-center justify-center bg-gradient-to-br from-muted via-surface to-primary-muted/50 text-xs text-muted-foreground">
                  {product.badge && (
                    <Badge variant="primary" className="absolute left-3 top-3">
                      {product.badge}
                    </Badge>
                  )}
                  <span>Product Image Placeholder</span>
                </div>

                <div className="flex flex-1 flex-col gap-3 p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs text-muted-foreground">
                        {product.category}
                      </p>
                      <h2 className="text-base font-semibold text-foreground">
                        {product.name}
                      </h2>
                    </div>
                    <span className="font-mono text-sm font-semibold text-foreground">
                      ${product.price}
                    </span>
                  </div>
                  <p className="flex-1 text-sm leading-6 text-muted-foreground">
                    {product.description}
                  </p>
                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => setSelectedProduct(product)}
                    >
                      Details
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1"
                      onClick={() => addToCart(product.id)}
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      <Dialog
        open={selectedProduct !== null}
        onClose={() => setSelectedProduct(null)}
        title={selectedProduct?.name ?? ""}
        description={
          selectedProduct
            ? `${selectedProduct.category} · $${selectedProduct.price}`
            : undefined
        }
        footer={
          selectedProduct && (
            <>
              <Button variant="outline" onClick={() => setSelectedProduct(null)}>
                Close
              </Button>
              <Button
                onClick={() => {
                  addToCart(selectedProduct.id);
                  setSelectedProduct(null);
                  setCartOpen(true);
                }}
              >
                Add to Cart
              </Button>
            </>
          )
        }
      >
        <p className="text-muted-foreground">{selectedProduct?.description}</p>
      </Dialog>

      <Dialog
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        title={`Shopping Cart (${totalItems})`}
        description="Demo checkout UI — no real payments or orders are submitted."
        footer={
          cartEntries.length > 0 ? (
            <div className="flex w-full items-center justify-between gap-4">
              <span className="text-sm font-semibold text-foreground">
                Subtotal: ${subtotal}
              </span>
              <Button
                onClick={() => {
                  // TODO (Step 2 - Create Order & Payment Session): Replace local demo checkout
                  // with a POST call to `/api/checkout` or your Spring Boot `/api/orders` endpoint
                  // with `{ items: cartEntries }`, save the pending order in your database, redirect
                  // to Stripe/Razorpay, and clear the cart only after payment/server confirmation.
                  setCart({});
                  setCheckoutDone(true);
                }}
              >
                Simulate Checkout
              </Button>
            </div>
          ) : (
            <Button variant="outline" onClick={() => setCartOpen(false)}>
              Continue Shopping
            </Button>
          )
        }
      >
        {checkoutDone ? (
          <Alert variant="success" title="Demo checkout completed">
            Cart cleared in local state. No payment was processed.
          </Alert>
        ) : cartEntries.length === 0 ? (
          <p className="text-muted-foreground">Your cart is currently empty.</p>
        ) : (
          <ul className="divide-y divide-border">
            {cartEntries.map(({ product, qty }) => (
              <li
                key={product.id}
                className="flex items-center justify-between gap-3 py-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">
                    {product.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    ${product.price} each
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <Button
                    size="icon"
                    variant="outline"
                    className="h-7 w-7"
                    aria-label={`Decrease quantity of ${product.name}`}
                    onClick={() => updateQty(product.id, -1)}
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </Button>
                  <span className="w-6 text-center font-mono text-xs tabular-nums">
                    {qty}
                  </span>
                  <Button
                    size="icon"
                    variant="outline"
                    className="h-7 w-7"
                    aria-label={`Increase quantity of ${product.name}`}
                    onClick={() => updateQty(product.id, 1)}
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-7 w-7 text-destructive"
                    aria-label={`Remove ${product.name}`}
                    onClick={() => removeItem(product.id)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Dialog>

      <MinimalFooter
        brand={storeName}
        copyright={`© 2026 ${storeName}. Demo e-commerce template (no real checkout).`}
        links={[
          { label: "Catalog", href: "#" },
          { label: "Shipping (Demo)", href: "#" },
        ]}
      />
    </div>
  );
}
