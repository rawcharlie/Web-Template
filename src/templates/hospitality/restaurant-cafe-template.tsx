"use client";

import { Utensils } from "lucide-react";
import { MultiColumnFooter } from "@/components/navigation/multi-column-footer";
import { ResponsiveMobileNavbar } from "@/components/navigation/responsive-mobile-navbar";
import { Badge } from "@/components/ui/badge";
import { Tabs } from "@/components/ui/tabs";
import { StatsSection } from "@/sections/about/stats-section";
import { ContactSection } from "@/sections/contact/contact-section";
import { SplitHero } from "@/sections/hero/split-hero";
import { TestimonialsGrid } from "@/sections/testimonials/testimonials-grid";

export interface RestaurantCafeTemplateProps {
  restaurantName?: string;
}

const MENU_CATEGORIES = [
  {
    value: "starters",
    label: "Starters",
    items: [
      { name: "Wood-Fired Garlic Flatbread", price: "$9", desc: "Herb butter, sea salt, roasted garlic dip." },
      { name: "Heirloom Tomato Bruschetta", price: "$11", desc: "Basil oil, aged balsamic, toasted sourdough." },
      { name: "Crispy Herb Potatoes", price: "$8", desc: "Smoked paprika aioli and chives." },
    ],
  },
  {
    value: "mains",
    label: "Mains",
    items: [
      { name: "Chargrilled Lemon Chicken", price: "$19", desc: "Seasonal greens, garlic mash, citrus jus." },
      { name: "Wild Mushroom Risotto", price: "$18", desc: "Arborio rice, thyme, aged parmesan." },
      { name: "Smoked Cheddar Burger", price: "$16", desc: "Brioche bun, caramelized onions, house pickles." },
    ],
  },
  {
    value: "drinks",
    label: "Drinks & Desserts",
    items: [
      { name: "Cold Brew Tonic", price: "$6", desc: "Single-origin espresso, botanical tonic, orange peel." },
      { name: "Warm Berry Crumble", price: "$9", desc: "Oat streusel served with vanilla bean gelato." },
      { name: "Spiced Iced Chai", price: "$5", desc: "House-steeped cardamom, ginger, oat milk." },
    ],
  },
];

export function RestaurantCafeTemplate({
  restaurantName = "Hearth & Table",
}: RestaurantCafeTemplateProps) {
  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <ResponsiveMobileNavbar
        brand={restaurantName}
        brandHref="#top"
        links={[
          { label: "Menu", href: "#menu" },
          { label: "Story", href: "#story" },
          { label: "Reviews", href: "#reviews" },
          { label: "Reserve", href: "#reserve" },
        ]}
        ctaLabel="Book Table"
        ctaHref="#reserve"
      />

      <div id="top">
        <SplitHero
          badge="Demo Template · Restaurant & Café"
          title="Seasonal comfort food crafted fresh every morning"
          description="Wood-fired small plates, locally roasted coffee, and a warm neighborhood dining room built for unhurried meals."
          primaryCta={{ label: "Explore Menu", href: "#menu" }}
          secondaryCta={{ label: "Reserve a Table", href: "#reserve" }}
          highlights={["Fresh daily menu", "Vegan options", "Walk-ins welcome"]}
          media={
            <div className="flex aspect-4/3 w-full items-center justify-center rounded-2xl border border-border bg-gradient-to-br from-amber-50 via-surface to-muted p-8 dark:from-amber-950/40 dark:via-surface dark:to-muted">
              <div className="flex flex-col items-center gap-3 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md">
                  <Utensils className="h-8 w-8" aria-hidden="true" />
                </span>
                <p className="text-sm font-semibold text-foreground">
                  Signature Dish Showcase
                </p>
                <p className="max-w-xs text-xs text-muted-foreground">
                  Replace with licensed food &amp; interior photography.
                </p>
              </div>
            </div>
          }
        />
      </div>

      <section id="menu" className="mx-auto max-w-5xl space-y-8 px-6 py-16 sm:py-20">
        <div className="space-y-2 text-center">
          <Badge variant="primary">Sample Menu</Badge>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            From our kitchen
          </h2>
          <p className="text-sm text-muted-foreground">
            Switch tabs to browse starters, mains, drinks, and desserts.
          </p>
        </div>

        <Tabs
          items={MENU_CATEGORIES.map((group) => ({
            value: group.value,
            label: group.label,
            content: (
              <ul className="divide-y divide-border">
                {group.items.map((dish) => (
                  <li
                    key={dish.name}
                    className="flex items-start justify-between gap-4 py-4 first:pt-1 last:pb-1"
                  >
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {dish.name}
                      </p>
                      <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
                        {dish.desc}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-sm font-semibold text-primary">
                      {dish.price}
                    </span>
                  </li>
                ))}
              </ul>
            ),
          }))}
        />
      </section>

      <div id="story">
        <StatsSection
          title="Our story in numbers (sample)"
          stats={[
            { value: "100%", label: "Local produce", description: "Regional farm partners." },
            { value: "8 AM", label: "Freshly baked", description: "Daily sourdough & pastries." },
            { value: "4.8/5", label: "Guest rating", description: "Sample review score." },
            { value: "Tue–Sun", label: "Open weekly", description: "Brunch & dinner service." },
          ]}
        />
      </div>

      <div id="reviews">
        <TestimonialsGrid
          title="What guests say"
          items={[
            {
              quote: "The mushroom risotto and cold brew tonic are reason enough to visit every week.",
              author: "Maya P.",
              role: "Local Regular",
              rating: 5,
            },
            {
              quote: "Warm staff, quick service, and genuinely thoughtful vegetarian plates.",
              author: "Ethan R.",
              role: "Weekend Brunch Guest",
              rating: 5,
            },
            {
              quote: "Cozy lighting and delicious flatbread — our favorite dinner spot.",
              author: "Nisha K.",
              role: "Guest",
              rating: 5,
            },
          ]}
        />
      </div>

      <div id="reserve">
        {/* TODO (Step 1 - Reservation Backend): Pass an `onSubmit` prop to <ContactSection /> that sends the table request to `/api/contact` or your Spring Boot API to save the reservation and check table availability. */}
        <ContactSection
          title="Table reservation inquiry"
          description="Demo inquiry form with client-side validation only. Connect a backend to confirm bookings."
          email="hello@example-cafe.test"
          phone="+1 (555) 419-2210"
          address="84 Market Lane, Downtown"
          hours={[
            "Tue–Fri: 8:00 AM – 9:30 PM",
            "Sat–Sun: 9:00 AM – 10:30 PM",
            "Monday: Closed",
          ]}
          submitLabel="Request Table"
        />
      </div>

      <MultiColumnFooter
        brand={restaurantName}
        description="Demo restaurant & café website template built with WebCraft UI."
        columns={[
          {
            title: "Explore",
            links: [
              { label: "Menu", href: "#menu" },
              { label: "Our Story", href: "#story" },
              { label: "Reviews", href: "#reviews" },
            ],
          },
          {
            title: "Visit",
            links: [{ label: "Reserve", href: "#reserve" }],
          },
        ]}
        copyright={`© 2026 ${restaurantName}. Demo template content.`}
      />
    </div>
  );
}
