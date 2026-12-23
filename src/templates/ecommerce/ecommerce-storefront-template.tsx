"use client";

import { useState } from "react";
import { Minus, Plus, Search, ShoppingBag, Trash2 } from "lucide-react";
import { Alert } from "@/components/feedback/alert";
import { MinimalFooter } from "@/components/navigation/minimal-footer";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/forms/input";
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
    description:
      "Seven-port travel dock supporting 4K display and fast charging.",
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

function ProductArt({ id }: { id: string }) {
  const art: Record<string, React.ReactNode> = {
    "desk-lamp": (
      <g>
        <path d="M184 225V92" stroke="#33302c" strokeWidth="12" />
        <ellipse cx="184" cy="223" rx="71" ry="13" fill="#34322d" />
        <ellipse cx="184" cy="135" rx="98" ry="22" fill="#ffdf8f" />
        <path d="M86 135a98 91 0 0 1 196 0Z" fill="#c05b34" />
        <path
          d="M109 108q10-30 38-41"
          fill="none"
          stroke="#e5976c"
          strokeWidth="10"
          strokeLinecap="round"
        />
      </g>
    ),
    "studio-headphones": (
      <g transform="rotate(-15 180 140)">
        <path
          d="M85 168V121a95 90 0 0 1 190 0V168"
          fill="none"
          stroke="#292928"
          strokeWidth="23"
        />
        {[85, 275].map((x) => (
          <g key={x}>
            <rect
              x={x - 38}
              y="116"
              width="76"
              height="114"
              rx="33"
              fill="#343432"
            />
            <ellipse cx={x} cy="171" rx="30" ry="42" fill="#88857e" />
            <ellipse cx={x} cy="171" rx="22" ry="35" fill="#55544f" />
          </g>
        ))}
      </g>
    ),
    "wool-desk-mat": (
      <g transform="rotate(-12 180 140)">
        <rect x="49" y="62" rx="16" width="262" height="153" fill="#495750" />
        <rect
          x="56"
          y="69"
          rx="12"
          width="248"
          height="139"
          fill="none"
          stroke="#cdd6bc"
          strokeDasharray="3 3"
        />
        <rect x="238" y="198" width="43" height="17" fill="#c78c61" />
      </g>
    ),
    "usb-hub": (
      <g transform="rotate(-22 180 140)">
        <path
          d="M80 160Q15 35 130 58H233"
          fill="none"
          stroke="#333"
          strokeWidth="9"
        />
        <rect x="216" y="49" width="45" height="18" rx="5" fill="#444" />
        <rect x="64" y="110" width="240" height="81" rx="17" fill="#50545b" />
        <rect x="64" y="110" width="240" height="63" rx="16" fill="#91969c" />
        {[108, 156, 204, 252].map((x) => (
          <rect key={x} x={x} y="176" width="26" height="8" fill="#232622" />
        ))}
      </g>
    ),
    "field-speaker": (
      <g>
        <rect x="105" y="38" width="150" height="204" rx="23" fill="#644532" />
        <rect x="119" y="38" width="143" height="204" rx="23" fill="#a77950" />
        {[89, 175].map((y, i) => (
          <g key={y}>
            <circle cx="190" cy={y} r={i ? 53 : 28} fill="#272522" />
            <circle cx="190" cy={y} r={i ? 44 : 21} fill="#423e39" />
            <circle cx="190" cy={y} r={i ? 19 : 11} fill="#171714" />
          </g>
        ))}
      </g>
    ),
    "cable-tray": (
      <g transform="rotate(-14 180 140)">
        <path d="M48 82H308V173H48Z" fill="#4c4845" />
        <path d="M48 173L77 208H334L308 173" fill="#111" />
        <rect x="77" y="131" width="257" height="77" rx="9" fill="#333332" />
        {Array.from({ length: 11 }, (_, i) => (
          <rect
            key={i}
            x={94 + i * 21}
            y="149"
            width="7"
            height="39"
            rx="3"
            fill="#151512"
          />
        ))}
      </g>
    ),
  };
  return (
    <svg
      viewBox="0 0 360 270"
      aria-hidden="true"
      className="size-full max-h-64 bg-[#eeeae2] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
    >
      <ellipse
        cx="185"
        cy="234"
        rx="104"
        ry="12"
        fill="#382d23"
        opacity=".09"
      />
      {art[id]}
    </svg>
  );
}
export function EcommerceStorefrontTemplate({
  storeName = "Atelier Goods",
}: {
  storeName?: string;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [selectedProduct, setSelectedProduct] = useState<DemoProduct | null>(
    null,
  );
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
    .filter(
      (entry): entry is { product: DemoProduct; qty: number } => entry !== null,
    );

  const totalItems = cartEntries.reduce((sum, entry) => sum + entry.qty, 0);
  const subtotal = cartEntries.reduce(
    (sum, entry) => sum + entry.product.price * entry.qty,
    0,
  );

  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-surface-elevated/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <span className="text-base font-semibold tracking-tight">
            {storeName}
          </span>
          <div className="flex items-center gap-3">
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

      <main
        id="catalog"
        className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6"
      >
        <div className="space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Everyday objects for focused workspaces
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
            Lighting, sound and desk essentials for a quieter place to work.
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

          <Input
            wrapperClassName="sm:max-w-xs"
            type="search"
            aria-label="Search products"
            placeholder="Search products"
            leftIcon={<Search size={16} />}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border-strong bg-surface p-10 text-center text-sm text-muted-foreground">
            No products matched your filters.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <Card
                role="article"
                key={product.id}
                className="flex flex-col overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-sm"
              >
                <div className="group relative flex overflow-hidden aspect-4/3 items-center justify-center bg-gradient-to-br from-muted via-surface to-primary-muted/50 text-xs text-muted-foreground">
                  {product.badge && (
                    <Badge
                      variant="primary"
                      className="absolute left-3 top-3 z-10"
                    >
                      {product.badge}
                    </Badge>
                  )}
                  <ProductArt id={product.id} />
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
              </Card>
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
              <Button
                variant="outline"
                onClick={() => setSelectedProduct(null)}
              >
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
        {selectedProduct && (
          <div className="mb-4 max-h-64 overflow-hidden rounded-xl">
            <ProductArt id={selectedProduct.id} />
          </div>
        )}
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
        copyright={`© 2026 ${storeName}.`}
        links={[{ label: "Back to catalog", href: "#catalog" }]}
      />
    </div>
  );
}
