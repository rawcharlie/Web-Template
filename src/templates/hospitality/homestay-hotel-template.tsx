import { Card } from "@/components/ui/card";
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
    summary:
      "Panoramic balcony facing the valley with private bath and morning coffee bar.",
  },
  {
    name: "Cedar Garden Cottage",
    price: "$185 / night",
    guests: "4 Guests · 2 Queen Beds",
    summary:
      "Standalone timber cottage surrounded by pine trees and quiet seating patio.",
  },
  {
    name: "Courtyard Loft",
    price: "$120 / night",
    guests: "2 Guests · Queen Bed",
    summary:
      "Bright upstairs loft with skylights, workspace desk, and fast Wi-Fi.",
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

function Ridge({ room }: { room?: number }) {
  return (
    <svg
      className={
        room === undefined ? "absolute inset-0 -z-10 size-full" : "block w-full"
      }
      viewBox="0 0 740 450"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect
        width="740"
        height="450"
        fill={room === 2 ? "#f1c184" : "#91b7bb"}
      />
      <circle cx="580" cy="103" r="65" fill="#ffedbe" />
      <path
        d="M0 160L98 91 138 125 228 51 365 171 475 114 523 156 600 90 740 160V450H0"
        fill="#749799"
      />
      <path d="M228 51L138 125 218 79 251 100 241 81 321 134Z" fill="#e5eee7" />
      <path
        d="M0 233L147 139 291 253 410 163 521 222 740 130V450H0"
        fill="#456d69"
      />
      <path d="M0 200Q246 330 410 266T740 183V450H0" fill="#244943" />
      {Array.from({ length: 52 }, (_, i) => (
        <path
          key={i}
          transform={`translate(${i * 15} ${230 + Math.sin(i * 0.1) * 47 + ((i * 43) % 54)}) scale(${((i % 7) + 4) / 10})`}
          d="M0 -110L-32 -25H-18L-48 30H-25L-60 104H-6V350H6V104H60L25 30H48L18 -25H32Z"
          fill="#112f2e"
        />
      ))}
      {room !== undefined && (
        <>
          <path
            fill={["#bf9969", "#906347", "#ae7955"][room]}
            fillRule="evenodd"
            d="M0 0H740V450H0ZM191 36V283H693V36Z"
          />
          <path
            d="M351 36V283M529 36V283M191 196H693"
            stroke="#423523"
            strokeWidth="12"
          />
          <path d="M0 0H207L167 125 211 360H0Z" fill="#fff0d4" />
          <rect y="313" width="740" height="137" fill="#573e31" />
          <rect
            x="49"
            y="253"
            width="456"
            height="128"
            rx="15"
            fill="#734b32"
          />
          <path d="M80 316H500L653 413V450H0V413Z" fill="#efe9dc" />
          {[92, 269].map((x) => (
            <rect
              key={x}
              x={x}
              y="273"
              width="164"
              height="66"
              rx="17"
              fill="#fff8ec"
            />
          ))}
          <path
            d="M51 355H558L640 405H6Z"
            fill={["#245958", "#ab603c", "#717844"][room]}
          />
          <path d="M613 316V222" stroke="#c19451" strokeWidth="9" />
          <path d="M586 182H644L665 244H565Z" fill="#ffe5a4" />
        </>
      )}
    </svg>
  );
}

export function HomestayHotelTemplate({
  propertyName = "Cedarline Homestay",
}: HomestayHotelTemplateProps) {
  return (
    <div className="min-h-screen w-full bg-background text-foreground [--primary:#23655b] [--primary-hover:#174a42] dark:[--primary:#99dfcc] [&_h2]:font-serif">
      <div className="relative isolate overflow-hidden bg-[#173d3a] text-white">
        <Ridge />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#092827]/95 via-[#092827]/75 to-[#092827]/30" />
        <TransparentHeroNavbar
          brand={propertyName}
          brandHref="#top"
          links={[
            { label: "Rooms", href: "#rooms" },
            { label: "Amenities", href: "#amenities" },
            { label: "Nearby", href: "#nearby" },
            { label: "Reviews", href: "#reviews" },
          ]}
          ctaLabel="Inquire"
          ctaHref="#booking"
        />

        <section
          id="top"
          className="mx-auto flex max-w-6xl flex-col items-start gap-5 px-6 py-16 sm:py-28"
        >
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-blue-100">
            Cedar Valley &middot; Mountain retreat
          </span>
          <h1 className="max-w-xl text-balance font-serif text-5xl tracking-tight sm:text-7xl">
            Wake up above the valley.
          </h1>
          <p className="max-w-lg text-base leading-7 text-white sm:text-lg">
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
            Three rooms share a cedar terrace overlooking the ridge. Breakfast
            starts at seven, and the path to Pine Ridge begins just beyond the
            garden gate.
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
              Nightly rates include breakfast and trail maps.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {ROOMS.map((room, index) => (
              <Card
                role="article"
                key={room.name}
                className="flex flex-col overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-sm"
              >
                <Ridge room={index} />
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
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
              </Card>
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
              <span className="text-sm font-medium text-foreground">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      <div id="reviews">
        <TestimonialsGrid
          title="Guest testimonials"
          items={[
            {
              quote:
                "Woke up to misty hills and fresh filter coffee every morning. Unforgettable stay.",
              author: "Rohan K.",
              role: "Weekend Guest",
              rating: 5,
            },
            {
              quote:
                "Thoughtful hosts, spotless rooms, and close to the best trails.",
              author: "Claire D.",
              role: "Solo Traveler",
              rating: 5,
            },
            {
              quote:
                "Our family loved the cedar cottage patio and quiet evenings.",
              author: "Anita & Sam",
              role: "Family Stay",
              rating: 5,
            },
          ]}
        />
      </div>

      <section id="nearby" className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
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
              <span className="text-xs text-muted-foreground">
                {item.distance}
              </span>
            </div>
          ))}
        </div>
      </section>

      <div id="booking">
        {/* TODO (Step 1 - Booking Inquiry Backend): Pass an `onSubmit` prop to <ContactSection /> that POSTs the guest inquiry to `/api/contact` or your Spring Boot API to store the request in your database and notify the host. */}
        <ContactSection
          title="Booking inquiry"
          description="Include your preferred dates, room and number of guests."
          email="stay@example-homestay.test"
          phone="+1 (555) 391-4402"
          address="18 Cedarline Road, Hill Valley"
          hours={["Check-in: 2:00 PM", "Check-out: 11:00 AM"]}
          submitLabel="Send Inquiry"
        />
      </div>

      <MultiColumnFooter
        brand={propertyName}
        description="A three-room retreat on the edge of Cedar Valley."
        columns={[
          {
            title: "Stay",
            links: [
              { label: "Rooms", href: "#rooms" },
              { label: "Amenities", href: "#amenities" },
              { label: "Nearby", href: "#nearby" },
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
        copyright={`© 2026 ${propertyName}.`}
      />
    </div>
  );
}
