"use client";

import { useState } from "react";
import { Clock, MapPin, MessageCircle, Phone, Utensils } from "lucide-react";
import { Input } from "@/components/forms/input";
import { Select } from "@/components/forms/select";
import { Textarea } from "@/components/forms/textarea";
import { MultiColumnFooter } from "@/components/navigation/multi-column-footer";
import { ResponsiveMobileNavbar } from "@/components/navigation/responsive-mobile-navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs } from "@/components/ui/tabs";
import { ContactSection } from "@/sections/contact/contact-section";
import { SplitHero } from "@/sections/hero/split-hero";
import { TestimonialsGrid } from "@/sections/testimonials/testimonials-grid";

export interface RestaurantWhatsappTemplateProps {
  restaurantName?: string;
  /** Digits only with country code (no +, spaces, or dashes), e.g. "919876543210". */
  whatsappNumber?: string;
}

// TODO (Step 1 - Replace Restaurant WhatsApp Number): Set your client's real WhatsApp Business
// number (digits only with country code, e.g. "919876543210") via props or src/config/site.ts.
const DEFAULT_WHATSAPP_NUMBER = "15554192210";

const MENU_TABS = [
  {
    value: "starters",
    label: "Starters",
    items: [
      {
        name: "Crispy Herb Bruschetta",
        price: "$9",
        description: "Wood-fired sourdough topped with vine tomatoes, basil, and garlic olive oil.",
      },
      {
        name: "Spiced Paneer & Pepper Skewers",
        price: "$12",
        description: "Chargrilled skewers served with mint-yogurt dip and pickled onions.",
      },
      {
        name: "Roasted Garlic Flatbread",
        price: "$8",
        description: "Warm blistered flatbread brushed with rosemary butter and sea salt.",
      },
    ],
  },
  {
    value: "mains",
    label: "Main Course",
    items: [
      {
        name: "Wood-Fired Margherita Pizza",
        price: "$16",
        description: "San Marzano tomato sauce, fresh mozzarella, and sweet garden basil.",
      },
      {
        name: "Herb Grilled Chicken Bowl",
        price: "$18",
        description: "Citrus-marinated chicken over saffron rice, roasted veggies, and garlic sauce.",
      },
      {
        name: "Truffle Mushroom Pasta",
        price: "$19",
        description: "Slow-simmered cream sauce with cremini mushrooms, thyme, and aged parmesan.",
      },
    ],
  },
  {
    value: "drinks",
    label: "Drinks & Desserts",
    items: [
      {
        name: "House Spiced Iced Tea",
        price: "$5",
        description: "Freshly brewed black tea infused with lemon, mint, and raw honey.",
      },
      {
        name: "Classic Cold Coffee",
        price: "$6",
        description: "Double espresso shaken with chilled milk and cocoa dust.",
      },
      {
        name: "Warm Chocolate Brownie",
        price: "$8",
        description: "Fudgy dark chocolate square served with vanilla bean ice cream.",
      },
    ],
  },
];

function buildWhatsAppUrl(phoneDigits: string, text: string): string {
  const sanitized = phoneDigits.replace(/\D/g, "") || DEFAULT_WHATSAPP_NUMBER;
  return `https://wa.me/${sanitized}?text=${encodeURIComponent(text)}`;
}

export function RestaurantWhatsappTemplate({
  restaurantName = "Saffron & Stone Kitchen",
  whatsappNumber = DEFAULT_WHATSAPP_NUMBER,
}: RestaurantWhatsappTemplateProps) {
  const [guestName, setGuestName] = useState("");
  const [requestType, setRequestType] = useState("table-booking");
  const [partyOrOrder, setPartyOrOrder] = useState("");

  const navbarWhatsappHref = buildWhatsAppUrl(
    whatsappNumber,
    `Hello ${restaurantName}! I would like to ask about a table reservation or menu order.`
  );

  const composedMessage = [
    `Hello ${restaurantName}!`,
    `Inquiry Type: ${
      requestType === "table-booking"
        ? "Table Reservation"
        : requestType === "pickup-order"
          ? "Pickup / Takeaway Order"
          : "Group / Event Catering"
    }`,
    guestName.trim() ? `Name: ${guestName.trim()}` : null,
    partyOrOrder.trim()
      ? `Details: ${partyOrOrder.trim()}`
      : "Details: Please share available times or today's specials.",
  ]
    .filter(Boolean)
    .join("\n");

  const customWhatsappHref = buildWhatsAppUrl(whatsappNumber, composedMessage);

  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <ResponsiveMobileNavbar
        brand={restaurantName}
        brandHref="#top"
        links={[
          { label: "Menu", href: "#menu" },
          { label: "WhatsApp Order", href: "#whatsapp-chat" },
          { label: "Reviews", href: "#reviews" },
          { label: "Contact", href: "#contact" },
        ]}
        whatsappHref={navbarWhatsappHref}
        whatsappLabel="WhatsApp"
        ctaLabel="Book Table"
        ctaHref="#contact"
      />

      <div id="top">
        <SplitHero
          badge="Demo Template · Restaurant + Navbar WhatsApp Contact"
          title="Fresh wood-fired plates, one WhatsApp tap away"
          description="Browse today's menu, message our kitchen directly on WhatsApp for quick table bookings or takeaway orders, or send an inquiry below."
          primaryCta={{ label: "Browse Menu", href: "#menu" }}
          secondaryCta={{ label: "Quick WhatsApp Chat", href: "#whatsapp-chat" }}
          highlights={["Instant WhatsApp chat", "Dine-in & takeaway", "Fresh daily specials"]}
          media={
            <div className="flex aspect-4/3 w-full items-center justify-center rounded-2xl border border-border bg-gradient-to-br from-emerald-50 via-surface to-muted p-8 dark:from-emerald-950/35 dark:via-surface dark:to-muted">
              <div className="flex flex-col items-center gap-3 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-success text-white shadow-md">
                  <Utensils className="h-8 w-8" aria-hidden="true" />
                </span>
                <p className="text-sm font-semibold text-foreground">
                  {restaurantName}
                </p>
                <p className="max-w-xs text-xs text-muted-foreground">
                  Replace this placeholder with licensed restaurant dining room and signature dish photos.
                </p>
                <a
                  href={navbarWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex h-9 items-center gap-1.5 rounded-lg border border-success/40 bg-success/10 px-4 text-xs font-medium text-success transition-colors hover:bg-success/20"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          }
        />
      </div>

      <section id="menu" className="mx-auto max-w-5xl space-y-8 px-6 py-16 sm:py-20">
        <div className="space-y-2 text-center">
          <Badge variant="primary">Sample Menu</Badge>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Today&apos;s kitchen favorites
          </h2>
          <p className="text-sm text-muted-foreground">
            Switch tabs to explore dishes, then message our WhatsApp desk to reserve or pre-order.
          </p>
        </div>

        <Tabs
          items={MENU_TABS.map((category) => ({
            value: category.value,
            label: category.label,
            content: (
              <ul className="divide-y divide-border">
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-start justify-between gap-4 py-4 first:pt-1 last:pb-1"
                  >
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-sm font-semibold text-primary">
                      {item.price}
                    </span>
                  </li>
                ))}
              </ul>
            ),
          }))}
        />
      </section>

      <section
        id="whatsapp-chat"
        className="@container border-y border-border bg-surface px-6 py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-5xl gap-8 @3xl:grid-cols-12 @3xl:items-start">
          <div className="space-y-4 @3xl:col-span-5">
            <Badge variant="success">Direct WhatsApp Desk</Badge>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Message the restaurant directly on WhatsApp
            </h2>
            <p className="text-sm leading-6 text-muted-foreground">
              Fill in your name, time, or dish choice below and click{" "}
              <strong className="text-foreground">Open WhatsApp Chat</strong>.
              WhatsApp will open directly to our restaurant contact with your message pre-filled.
            </p>
            <ul className="space-y-2.5 pt-1 text-xs text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-success" aria-hidden="true" />
                <span>Sample WhatsApp contact: +{whatsappNumber.replace(/\D/g, "")}</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Replies daily between 10:00 AM – 10:30 PM</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>28 Spice Market Street, City Center</span>
              </li>
            </ul>
          </div>

          <div className="space-y-4 rounded-2xl border border-border bg-surface-elevated p-6 shadow-sm @3xl:col-span-7">
            <div className="grid gap-4 @md:grid-cols-2">
              <Input
                label="Your name"
                placeholder="Aryan Sharma"
                value={guestName}
                onChange={(event) => setGuestName(event.target.value)}
              />
              <Select
                label="Request type"
                value={requestType}
                onChange={(event) => setRequestType(event.target.value)}
                options={[
                  { value: "table-booking", label: "Table Reservation" },
                  { value: "pickup-order", label: "Takeaway / Pickup Order" },
                  { value: "catering", label: "Group / Event Catering" },
                ]}
              />
            </div>

            <Textarea
              label="Date, guests, or dishes"
              placeholder="e.g., Table for 4 tonight at 8:00 PM near the patio, or 2 Margherita Pizzas for pickup."
              rows={3}
              value={partyOrOrder}
              onChange={(event) => setPartyOrOrder(event.target.value)}
            />

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-xs text-muted-foreground">
                Opens <code className="font-mono">wa.me</code> with your message ready to send.
              </p>
              <Button
                type="button"
                variant="primary"
                className="bg-success text-white hover:bg-success/90"
                leftIcon={<MessageCircle className="h-4 w-4" />}
                onClick={() => {
                  // TODO (Step 2 - Optional Order Logging): Before opening WhatsApp, you can also
                  // POST { guestName, requestType, partyOrOrder } to `/api/contact` or your Spring Boot
                  // backend to log incoming inquiries in your database.
                  window.open(customWhatsappHref, "_blank", "noopener,noreferrer");
                }}
              >
                Open WhatsApp Chat
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div id="reviews">
        <TestimonialsGrid
          title="Loved by neighborhood diners"
          items={[
            {
              quote: "Messaged them on WhatsApp 20 minutes before arriving and our table was ready right on time.",
              author: "Neha G.",
              role: "Weekend Guest",
              rating: 5,
            },
            {
              quote: "Wood-fired pizzas and spiced skewers are consistently fresh. Ordering pickup takes seconds.",
              author: "Daniel L.",
              role: "Local Regular",
              rating: 5,
            },
            {
              quote: "Warm staff, thoughtful vegetarian choices, and super fast replies.",
              author: "Meera S.",
              role: "Family Diner",
              rating: 5,
            },
          ]}
        />
      </div>

      <div id="contact">
        {/* TODO (Step 3 - Reservation Form Backend): Pass an `onSubmit` prop to <ContactSection /> that POSTs the inquiry to `/api/contact` or your Spring Boot API to store reservations in your database. */}
        <ContactSection
          title="Or send a reservation inquiry"
          description="Prefer email instead of WhatsApp? Submit your request below (demo mode until backend handler is connected)."
          email="hello@example-kitchen.test"
          phone="+1 (555) 419-2210"
          address="28 Spice Market Street, City Center"
          hours={[
            "Mon–Fri: 11:00 AM – 10:30 PM",
            "Sat–Sun: 9:30 AM – 11:00 PM",
          ]}
          submitLabel="Send Inquiry"
        />
      </div>

      <MultiColumnFooter
        brand={restaurantName}
        description="Demo restaurant template with built-in WhatsApp navbar & direct chat composer."
        columns={[
          {
            title: "Restaurant",
            links: [
              { label: "Menu", href: "#menu" },
              { label: "WhatsApp Order", href: "#whatsapp-chat" },
              { label: "Reviews", href: "#reviews" },
            ],
          },
          {
            title: "Connect",
            links: [
              { label: "Message on WhatsApp", href: navbarWhatsappHref },
              { label: "Book Table", href: "#contact" },
            ],
          },
        ]}
        copyright={`© 2026 ${restaurantName}. Demo template content.`}
      />
    </div>
  );
}
