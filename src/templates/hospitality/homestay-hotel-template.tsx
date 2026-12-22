import { Coffee, Compass, MapPin, Mountain, Wifi } from "lucide-react";
import { MultiColumnFooter } from "@/components/navigation/multi-column-footer";
import { TransparentHeroNavbar } from "@/components/navigation/transparent-hero-navbar";
import { Badge } from "@/components/ui/badge";
import { ContactSection } from "@/sections/contact/contact-section";
import { TestimonialsGrid } from "@/sections/testimonials/testimonials-grid";

export interface HomestayHotelTemplateProps {
  propertyName?: string;
}

const ROOMS = [
  {
    name: "Ridge View Suite",
    price: "$145 / night",
    guests: "2 Guests · King Bed",
    summary: "Panoramic balcony facing the valley with private bath and morning coffee bar.",
  },
  {
    name: "Cedar Garden Cottage",
    price: "$185 / night",
    guests: "4 Guests · 2 Queen Beds",
    summary: "Standalone timber cottage surrounded by pine trees and quiet seating patio.",
  },
  {
    name: "Courtyard Loft",
    price: "$120 / night",
    guests: "2 Guests · Queen Bed",
    summary: "Bright upstairs loft with skylights, workspace desk, and fast Wi-Fi.",
  },
];

const AMENITIES = [
  { label: "High-speed Wi-Fi", icon: Wifi },
  { label: "Homemade breakfast", icon: Coffee },
  { label: "Guided trail maps", icon: Compass },
  { label: "Scenic viewpoints", icon: Mountain },
];

const ATTRACTIONS = [
  { place: "Pine Ridge Overlook", distance: "12 min drive" },
  { place: "Artisan Village Market", distance: "8 min walk" },
  { place: "Cascade River Trail", distance: "18 min drive" },
];

export function HomestayHotelTemplate({
  propertyName = "Cedarline Homestay",
}: HomestayHotelTemplateProps) {
  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <div className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white">
        <TransparentHeroNavbar
          brand={propertyName}
          brandHref="#top"
          links={[
            { label: "Rooms", href: "#rooms" },
            { label: "Amenities", href: "#amenities" },
            { label: "Gallery", href: "#gallery" },
            { label: "Reviews", href: "#reviews" },
          ]}
          ctaLabel="Inquire"
          ctaHref="#booking"
        />

        <section
          id="top"
          className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 py-24 text-center sm:py-32"
        >
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-blue-100">
            Demo Template · Homestay &amp; Boutique Hotel
          </span>
          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
            Quiet mountain stays wrapped in warm hospitality
          </h1>
          <p className="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Unwind in sunlit suites, wake up to fresh local breakfasts, and
            explore scenic trails just minutes from our doorstep.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href="#booking"
              className="inline-flex h-11 items-center justify-center rounded-lg bg-white px-6 text-sm font-medium text-slate-950 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Booking Inquiry
            </a>
            <a
              href="#rooms"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-white/25 bg-white/10 px-6 text-sm font-medium text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              View Rooms
            </a>
          </div>
        </section>
      </div>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Property Overview
          </p>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            A calm retreat designed for slow travel
          </h2>
          <p className="text-sm leading-7 text-muted-foreground sm:text-base">
            Replace this overview with your client&apos;s story, check-in details,
            and licensed property photos. All inquiry actions below operate in
            client-side demo mode.
          </p>
        </div>
      </section>

      <section id="rooms" className="bg-surface px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Rooms &amp; suites
            </h2>
            <p className="text-sm text-muted-foreground">
              Sample room cards with pricing and capacity metadata.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {ROOMS.map((room) => (
              <article
                key={room.name}
                className="flex flex-col overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-sm"
              >
                <div className="flex aspect-4/3 items-center justify-center bg-gradient-to-br from-primary-muted to-muted text-xs text-muted-foreground">
                  Room Photo Placeholder
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-semibold text-foreground">
                      {room.name}
                    </h3>
                    <Badge variant="primary">{room.price}</Badge>
                  </div>
                  <p className="text-xs font-medium text-muted-foreground">
                    {room.guests}
                  </p>
                  <p className="flex-1 text-sm leading-6 text-muted-foreground">
                    {room.summary}
                  </p>
                  <a
                    href="#booking"
                    className="mt-2 inline-flex h-9 items-center justify-center rounded-lg border border-border bg-surface text-sm font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    Inquire about room
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="amenities" className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Amenities
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AMENITIES.map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-xl border border-border bg-surface-elevated p-5 shadow-sm"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-muted text-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-sm font-medium text-foreground">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="gallery" className="bg-surface px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-6">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Gallery
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {["Morning Terrace", "Living Lounge", "Garden Path", "Dining Room", "Sunset Ridge", "Courtyard"].map(
              (caption) => (
                <div
                  key={caption}
                  className="flex aspect-4/3 items-end rounded-xl border border-border bg-gradient-to-br from-muted via-surface-elevated to-primary-muted/60 p-4"
                >
                  <span className="rounded-md bg-background/85 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur-xs">
                    {caption}
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      <div id="reviews">
        <TestimonialsGrid
          title="Guest testimonials"
          items={[
            {
              quote: "Woke up to misty hills and fresh filter coffee every morning. Unforgettable stay.",
              author: "Rohan K.",
              role: "Weekend Guest",
              rating: 5,
            },
            {
              quote: "Thoughtful hosts, spotless rooms, and close to the best trails.",
              author: "Claire D.",
              role: "Solo Traveler",
              rating: 5,
            },
            {
              quote: "Our family loved the cedar cottage patio and quiet evenings.",
              author: "Anita & Sam",
              role: "Family Stay",
              rating: 5,
            },
          ]}
        />
      </div>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Nearby attractions
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {ATTRACTIONS.map((item) => (
            <div
              key={item.place}
              className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface-elevated p-5 shadow-sm"
            >
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                <span className="text-sm font-medium text-foreground">
                  {item.place}
                </span>
              </div>
              <span className="text-xs text-muted-foreground">{item.distance}</span>
            </div>
          ))}
        </div>
      </section>

      <div id="booking">
        {/* TODO (Step 1 - Booking Inquiry Backend): Pass an `onSubmit` prop to <ContactSection /> that POSTs the guest inquiry to `/api/contact` or your Spring Boot API to store the request in your database and notify the host. */}
        <ContactSection
          title="Booking inquiry"
          description="Demo inquiry form — client-side validation only. No real reservations are created."
          email="stay@example-homestay.test"
          phone="+1 (555) 391-4402"
          address="18 Cedarline Road, Hill Valley"
          hours={["Check-in: 2:00 PM", "Check-out: 11:00 AM"]}
          submitLabel="Send Inquiry"
        />
      </div>

      <MultiColumnFooter
        brand={propertyName}
        description="Demo hospitality website template built with WebCraft UI."
        columns={[
          {
            title: "Stay",
            links: [
              { label: "Rooms", href: "#rooms" },
              { label: "Amenities", href: "#amenities" },
              { label: "Gallery", href: "#gallery" },
            ],
          },
          {
            title: "Plan",
            links: [
              { label: "Reviews", href: "#reviews" },
              { label: "Booking Inquiry", href: "#booking" },
            ],
          },
        ]}
        copyright={`© 2026 ${propertyName}. Demo template content.`}
      />
    </div>
  );
}
