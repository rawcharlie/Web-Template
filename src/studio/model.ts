import { art, pattern, industryFeatures } from "./patterns";
import { z } from "zod";
import { REGISTRY_ITEMS } from "@/registry";

export const library = Object.fromEntries(REGISTRY_ITEMS.map((i) => [i.id, i]));
export const kits: Record<string, string[]> = {
  "Creative studio": ["Brand strategy", "Digital design", "Development"],
  "Dental clinic": ["Preventive care", "Orthodontics", "Emergency visits"],
  Restaurant: ["Seasonal menu", "Table bookings", "Private events"],
  Hotel: ["Rooms & suites", "Guest amenities", "Local experiences"],
  "Real estate": ["Properties for sale", "Rentals", "Book a viewing"],
  Gym: ["Memberships", "Trainers", "Classes"],
  Salon: ["Hair styling", "Skin care", "Appointments"],
  Coaching: ["Courses", "Faculty", "Admissions"],
  Photography: ["Portraits", "Weddings", "Events"],
  Construction: ["Residential", "Commercial", "Request a quote"],
  "Law firm": ["Consultation", "Dispute resolution", "Business advice"],
  Travel: ["Destinations", "Itineraries", "Packages"],
  "Local services": ["Service areas", "Estimates", "Schedule a visit"],
  SaaS: ["Collaboration", "Analytics", "Automation"],
  Store: ["New arrivals", "Best sellers", "Special orders"],
};
export const palettes: Record<string, [string, string, string]> = {
  Studio: ["#4f46e5", "#eef2ff", "system-ui"],
  Clinic: ["#08786f", "#dcfce7", "Arial"],
  Resort: ["#825630", "#f5ede5", "Georgia"],
  Dining: ["#9f3524", "#fff1df", "Georgia"],
  Corporate: ["#204e85", "#e0f2fe", "Arial"],
  Minimal: ["#262626", "#f5f5f5", "system-ui"],
  Retail: ["#9d174d", "#fce7f3", "system-ui"],
  Software: ["#6d28d9", "#f3e8ff", "system-ui"],
};
const id = z.string().regex(/^[a-zA-Z0-9_-]+$/);
const item = id.refine((v) => Object.hasOwn(library, v));
const strings = z.record(z.string(), z.string());
const color = z.string().regex(/^#[0-9a-f]{6}$/i);
const block = z.object({
  uid: id,
  id: item,
  props: strings,
  origins: z.array(z.string()).optional(),
  label: z.string().optional(),
  locked: z.boolean().optional(),
  duration: z.number().min(0).max(5000).optional(),
  delay: z.number().min(0).max(5000).optional(),
  elements: z
    .record(
      z.string().regex(/^[a-z0-9.]+$/),
      z.object({
        size: z.number().optional(),
        weight: z.number().optional(),
        padding: z.number().optional(),
        color: color.optional(),
        width: z.number().optional(),
        text: z.string().optional(),
        align: z.enum(["left", "center", "right"]).optional(),
      }),
    )
    .optional(),
  originalCode: z.string().optional(),
  code: z.string().optional(),
  hidden: z.boolean(),
  mobileSpace: z.number().min(0).max(160).optional(),
  visibility: z.enum(["All", "Desktop", "Mobile"]).optional(),
  align: z.enum(["Default", "Left", "Center", "Right"]).optional(),
  motion: z
    .enum(["None", "Fade", "Rise", "Zoom", "Blur", "Slide", "Float", "Tilt"])
    .optional(),
  background: z
    .string()
    .regex(/^#[a-f0-9]{6}$/i)
    .optional(),
  space: z.number().min(0).max(160),
  anchor: z.string().regex(/^[\w-]*$/),
});
export type Block = z.infer<typeof block>;
const project = z.object({
  uid: id,
  name: z.string(),
  style: z
    .string()
    .refine((k) => k === "" || Object.hasOwn(art, k))
    .optional(),
  industry: z.string().refine((v) => Object.hasOwn(kits, v)),
  stage: z.string(),
  notes: z.string(),
  previous: z.array(z.string()).optional(),
  details: strings.optional(),
  review: z
    .object({
      key: z.string().uuid(),
      password: z.string().uuid(),
      expires: z.number(),
    })
    .optional(),
  feedback: z
    .array(
      z.object({
        uid: z.string(),
        note: z.string(),
        date: z.string(),
        done: z.boolean(),
      }),
    )
    .optional(),
  email: z.string(),
  phone: z.string(),
  address: z.string(),
  description: z.string(),
  logo: z.string(),
  website: z.string(),
  primary: color,
  secondary: color,
  font: z.enum(["Arial", "Georgia", "system-ui", "monospace"]),
  radius: z.number().min(0).max(60),
  dark: z.boolean(),
  blocks: z.array(block),
  checks: z.array(z.string()),
  integration: strings,
  overrides: strings,
  updated: z.number(),
  exports: z.array(z.string()),
});
export type Project = z.infer<typeof project>;
export const schema = z.object({
  version: z.literal(1),
  projects: z.array(project).min(1),
  active: id,
  favorites: z.array(item),
  recent: z.array(item),
  collections: z.array(
    z.object({ name: z.string(), blocks: z.array(block), overrides: strings }),
  ),
  history: z.array(project),
});
export type Workspace = z.infer<typeof schema>;
export function makeBlock(id: string): Block {
  return {
    id,
    uid: crypto.randomUUID(),
    props: {},
    hidden: false,
    space: 0,
    anchor:
      (
        {
          "contact-section": "contact",
          "services-grid": "services",
          "faq-section": "faq",
        } as Record<string, string>
      )[id] || "",
  };
}
export function create(
  name: string,
  industry = "Creative studio",
  starter = "kit",
): Project {
  const [primary, secondary, font] =
    palettes[
      (
        {
          "Dental clinic": "Clinic",
          Hotel: "Resort",
          Restaurant: "Dining",
          SaaS: "Software",
          Store: "Retail",
        } as Record<string, string>
      )[industry] || "Studio"
    ];
  return {
    uid: crypto.randomUUID(),
    name,
    industry,
    style:
      (
        {
          Hotel: "Editorial",
          Restaurant: "Vintage",
          "Dental clinic": "Clinic",
          SaaS: "Bento",
          Photography: "Cinematic",
          "Law firm": "Classic",
          Store: "Commerce",
          Gym: "Bold",
          Salon: "Organic",
          "Real estate": "Corporate",
          Construction: "Swiss",
          Travel: "Glass",
        } as Record<string, string>
      )[industry] || "",
    description: "",
    phone: "",
    email: "",
    address: "",
    logo: "",
    website: "",
    notes: "",
    stage: "Draft",
    primary,
    secondary,
    font: font as Project["font"],
    radius: 12,
    dark: false,
    updated: Date.now(),
    integration: {},
    checks: [],
    exports: [],
    overrides: {},
    blocks: (starter === "blank"
      ? []
      : starter === "kit"
        ? [
            "minimal-navbar",
            ["SaaS", "Gym", "Travel"].includes(industry)
              ? "gradient-hero"
              : "centered-hero",
            "services-grid",
            ...(industryFeatures[industry] ? ["industry-feature"] : []),
            "faq-section",
            "contact-section",
            "minimal-footer",
          ]
        : [starter]
    ).map((id) =>
      id === "industry-feature"
        ? pattern(makeBlock("card"), industryFeatures[industry], kits[industry])
        : makeBlock(id),
    ),
  };
}
export function initial(): Workspace {
  const p = create("Studio North");
  return {
    version: 1,
    projects: [p],
    active: p.uid,
    favorites: [],
    recent: [],
    collections: [],
    history: [],
  };
}
export const toggle = (a: string[], s: string) =>
  a.includes(s) ? a.filter((x) => x !== s) : [...a, s];
export const checklist = [
  "Replace sample copy and media",
  "Verify rights to assets",
  "Test phone, email and links",
  "Check mobile and keyboard navigation",
  "Confirm forms reach the client",
  "Connect required providers",
  "Review page title and search metadata",
  "Run a production build",
];
export const integrations: Record<string, string> = {
  WhatsApp: "International number with country code",
  Maps: "Google Maps share URL",
  Booking: "Booking calendar URL",
  Razorpay: "Hosted payment link",
  Stripe: "Hosted payment link",
  CMS: "Published content URL",
  Cloudinary: "Public image URL",
  Analytics: "Google measurement ID (G-…)",
  Contact:
    "Configure the selected provider in the exported server’s .env.local. Webhook accepts a Spring Boot URL. Resend needs a verified sender.",
  Supabase:
    "For Supabase, review inquiries.sql and set SUPABASE_URL and SUPABASE_SECRET_KEY on your server.",
};
export function links(p: Project) {
  return Object.entries(p.integration).flatMap(([name, v]) => {
    if (name === "WhatsApp" && /^\d{7,15}$/.test(v.replace(/\D/g, "")))
      return [[name, "https://wa.me/" + v.replace(/\D/g, "")]];
    return ["Maps", "Booking", "Razorpay", "Stripe", "CMS"].includes(name) &&
      /^https:\/\/[^/\s]+/.test(v)
      ? [[name, v]]
      : [];
  });
}
export function warnings(p: Project) {
  const visible = p.blocks.filter((b) => !b.hidden);
  return [
    ...(!visible.length ? ["No visible blocks"] : []),
    ...(!p.description ? ["Add a search description"] : []),
    ...(!p.website ? ["Set the public site URL"] : []),
    ...new Set(
      visible.flatMap((b) => {
        if (
          library[b.id].category === "templates" ||
          b.id === "newsletter-footer"
        )
          return [
            library[b.id].name +
              " contains sample content or demo features. Review before delivery.",
          ];
        if (b.id === "contact-section")
          return [
            "Configure and test contact delivery in .env.local before accepting enquiries.",
          ];
        return [];
      }),
    ),
    ...Object.entries(p.integration)
      .filter(
        ([key, v]) =>
          v &&
          key !== "provider" &&
          !links(p).some(([k]) => key === k) &&
          !(key === "Analytics" && /^G-[A-Z0-9]+$/.test(v)),
      )
      .map(([key]) => key + " needs setup or verification"),
  ];
}
export function theme(p: Project) {
  const rgb = p.primary
    .slice(1)
    .match(/../g)!
    .map((s) => parseInt(s, 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return `
${p.style && Object.hasOwn(art, p.style) ? "@scope ([data-layer]) {" + art[p.style as keyof typeof art] + "}" : ""}
@media(max-width:639px){.wc-desktop{display:none}.wc-block{padding-block:var(--mobile-space)!important}}
@media(min-width:640px){.wc-mobile{display:none}}
.wc-block[data-bg] > :first-child{background:var(--block-bg)}
@media(prefers-reduced-motion:no-preference){
@keyframes wc-zoom{from{opacity:0;transform:scale(.9)}}
@keyframes wc-blur{from{filter:blur(12px);opacity:0}}
@keyframes wc-slide{from{transform:translateX(-40px);opacity:0}}
@keyframes wc-float{50%{transform:translateY(-8px)}}
@keyframes wc-tilt{from{transform:perspective(900px) rotateX(12deg);opacity:0}}
.wc-Zoom{animation-name:wc-zoom}.wc-Blur{animation-name:wc-blur}.wc-Slide{animation-name:wc-slide}.wc-Float{animation:wc-float 3s infinite}.wc-Tilt{animation-name:wc-tilt}
@keyframes wc-fade{from{opacity:0}}
@keyframes wc-rise{from{opacity:0;transform:translateY(24px)}}
.wc-Fade{animation:wc-fade .6s ease-out}.wc-Rise{animation:wc-rise .6s ease-out}}
:root,html.dark,html.light{--primary:${p.primary};--ring:${p.primary};--primary-hover:color-mix(in srgb,var(--primary),black 15%);--primary-foreground:${rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722 > 0.179 ? "#000" : "#fff"};--primary-muted:${p.secondary};--secondary:${p.secondary};--font-geist-sans:${p.font};--font-sans:${p.font};--radius-sm:${p.radius * 0.5}px;--radius-md:${p.radius * 0.75}px;--radius-lg:${p.radius}px;--radius-xl:${p.radius * 1.4}px} body{font-family:${p.font};margin:0}`;
}
