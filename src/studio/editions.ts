import { create, makeBlock, type BrandSettings, type Project } from "./model";

// The same vector art is used in the picker and in the self-contained project.
const alpine = `<svg viewBox="0 0 600 440" role="img" aria-label="Mountain lake at sunset" preserveAspectRatio="xMidYMid slice">
<rect width="600" height="440" fill="#f7dfb8"/>
<circle cx="403" cy="146" r="83" fill="#eb7447"/>
<path fill="#d8b084" d="M0 174 124 115 170 154 207 139 325 208 460 116 508 143 600 90V304H0Z"/>
<path fill="#929d7e" d="M0 93 108 152 231 244 339 180 396 206 532 141 600 130V324H0Z"/>
<path fill="#507969" d="M0 142 73 177 142 187 249 254 382 230 475 197 600 184V330H0Z"/>
<path fill="#275648" d="M600 119 520 186 420 229 312 252 222 287H600Z"/>
<path fill="#183e36" d="M0 144 90 200 113 227 290 288H0Z"/>
<path fill="#88afa1" d="M0 277H600V440H0Z"/>
<path fill="#f8d893" d="M336 281h114l-95 6 89 6-45 5 73 5-144 6 85 5-92 6 164 3-105-9 53-8-35-3 42-10-57-4Z"/>
${Array.from({ length: 34 }, (_, i) => `<path stroke="#f2dec1" opacity=".55" d="M${(i * 43) % 557} ${283 + i * 4.5}h${13 + ((i * 41) % 78)}"/>`).join("")}
<path fill="#102f29" d="M0 316Q135 343 270 440H0ZM600 300Q483 331 388 440H600Z"/>
${Array.from({ length: 56 }, (_, i) => {
  const x = i < 28 ? i * 7 : 600 - (i - 28) * 6;
  const y = 330 + Math.min(x, 600 - x) * 0.46;
  const h = 30 + ((i * 43) % 86);
  return `<path transform="translate(${x} ${y}) scale(${h / 100})" fill="#102f29" d="M0-100 12-55 7-55 18-28 12-30 24 0H-24L-12-30-18-28-7-55-12-55Z"/>`;
}).join("")}
<path fill="none" stroke="#283930" strokeWidth="3" d="M183 85q10-4 17 5 4-11 15-10m-4-15q8-3 12 4 5-8 12-8"/>
</svg>`;

const press = `<svg viewBox="0 0 600 440" role="img" aria-label="An abstract screen print in cobalt and tangerine" preserveAspectRatio="xMidYMid slice">
<rect width="600" height="440" fill="#fbc1cf"/>
<path fill="#ff5428" d="M0 0h300v440H0z"/><circle cx="300" cy="218" r="196" fill="#f8efce"/>
<g transform="translate(300 220) rotate(-23)">
${Array.from({ length: 16 }, (_, i) => `<ellipse rx="55" ry="183" fill="none" stroke="#223bb5" strokeWidth="9" transform="rotate(${i * 11.25})"/>`).join("")}
<circle r="55" fill="#18191d"/><circle r="21" fill="#fff471"/></g>
<path stroke="#18191d" strokeWidth="3" d="M25 35h24M37 23v24M551 406h24m-12-12v24M551 35h24m-12-12v24M25 406h24m-12-12v24"/>
</svg>`;

const pulse = `<svg viewBox="0 0 600 440" role="img" aria-label="Layered signals moving through a grid" preserveAspectRatio="xMidYMid slice">
<rect width="600" height="440" fill="#101823"/>
${Array.from({ length: 15 }, (_, i) => `<path stroke="#233347" d="M${i * 40} 0v440M0 ${i * 40}h600"/>`).join("")}
${Array.from({ length: 40 }, (_, i) => `<path d="M-20 ${140 + i * 5} C 124 ${-80 + i * 10} 206 ${507 - i * 6} 315 ${181 + i * 4} S 455 ${-100 + i * 14} 620 ${137 + i * 4}" fill="none" stroke="${i < 18 ? "#82a3ff" : "#6ff9ca"}" opacity="${0.33 + i * 0.016}" strokeWidth="2"/>`).join("")}
<g fill="#6ff9ca"><circle cx="39" cy="37" r="5"/><circle cx="561" cy="402" r="5"/></g>
<g fill="#dae7f6" fontFamily="monospace" fontSize="13" letterSpacing="2"><text x="55" y="42">SIGNAL / LIVE</text><text x="32" y="404">01   02   03   04   05   06</text></g></svg>`;

type Edition = {
  id: string;
  name: string;
  industry: string;
  design: BrandSettings;
  visual: string;
  tag: string;
  title: string;
  lead: string;
  cta: string;
  section: string;
  items: string[][];
  invitation: string;
};
export const editions: Edition[] = [
  {
    id: "alpine",
    name: "Stillwater",
    industry: "Hotel",
    design: {
      primary: "#214b3b",
      secondary: "#f7efdf",
      font: "Arial",
      heading: "Georgia",
      radius: 6,
      buttonShape: "Pill",
      dark: false,
      elevation: "Flat",
    },
    visual: alpine,
    tag: "Lakefront retreat",
    title: "A slower rhythm by the lake.",
    lead: "Wake to pine trees and still water. Spend the day on the trail, then come home to a wood fire.",
    cta: "Explore the stay",
    section: "At the lodge",
    items: [
      ["Cabins", "Private decks and a clear view of the lake from every bed."],
      ["The table", "A changing supper menu built around the morning harvest."],
      ["Outdoors", "Borrow a canoe or ask us for a map of the ridge trails."],
    ],
    invitation: "Plan your stay",
  },
  {
    id: "press",
    name: "Overprint",
    industry: "Creative studio",
    design: {
      primary: "#263cbd",
      secondary: "#fff5dd",
      font: "Arial",
      heading: "Arial",
      radius: 0,
      buttonShape: "Square",
      dark: false,
      elevation: "Flat",
    },
    visual: press,
    tag: "Independent design practice",
    title: "Make it unmistakable.",
    lead: "We build visual identities for people with a different way of seeing things.",
    cta: "Our practice",
    section: "What we do",
    items: [
      [
        "Identity",
        "A distinctive mark, a type system and the rules that make them work together.",
      ],
      [
        "Digital",
        "Websites built around the way your audience reads, explores and buys.",
      ],
      [
        "Print",
        "Packaging, publications and campaigns that feel good in your hands.",
      ],
    ],
    invitation: "Bring us a brief",
  },
  {
    id: "pulse",
    name: "Relay",
    industry: "SaaS",
    design: {
      primary: "#75f5c7",
      secondary: "#182538",
      font: "system-ui",
      heading: "system-ui",
      radius: 16,
      buttonShape: "Rounded",
      dark: true,
      elevation: "Soft",
    },
    visual: pulse,
    tag: "Infrastructure monitoring",
    title: "Find the signal in your systems.",
    lead: "Trace a slow request from the first alert to the exact service that needs attention.",
    cta: "See the workflow",
    section: "From alert to answer",
    items: [
      [
        "Collect",
        "Bring metrics and traces from your existing tools into one timeline.",
      ],
      [
        "Investigate",
        "Follow each request across services and compare releases side by side.",
      ],
      [
        "Respond",
        "Send an incident summary and the relevant trace to the on-call engineer.",
      ],
    ],
    invitation: "Request a demo",
  },
];

const base = `.ed{container-type:inline-size;font-family:var(--font-sans);color:var(--foreground);background:var(--background);overflow-wrap:anywhere;line-height:1.5}
.ed *{box-sizing:border-box}.ed :is(h1,h2,h3,p){margin:0;color:inherit}
.ed :is(h1,h2,h3){font-family:var(--wc-heading);letter-spacing:-.047em;line-height:1.04;font-weight:650}
.ed h1{font-size:clamp(2.4rem,6.2cqw,6.4rem)}
.ed h2{font-size:clamp(2rem,4.5cqw,4.5rem)}
.ed h3{font-size:1.45rem;margin:1.1rem 0 .6rem}
.ed small{font:600 .72rem/1.5 monospace;letter-spacing:.12em;text-transform:uppercase}
.ed .inner{margin:auto;max-width:1520px;padding:calc(7cqw * var(--wc-space)) 6cqw}
.ed .mast{display:flex;align-items:center;justify-content:space-between;gap:20px;padding-block:calc(1.4rem * var(--wc-space));border-bottom:1px solid var(--border)}
.ed .mast a:first-child{font:700 1.4rem var(--wc-heading);letter-spacing:-.04em}
.ed a{color:inherit;text-decoration:none}.ed a:hover{text-decoration:underline}
.ed .cta{display:inline-flex;align-items:center;padding:.9rem 1.3rem;font-size:.9rem;font-weight:600;border-radius:var(--wc-button);color:var(--primary-foreground);background:var(--primary)}
.ed .scene{display:grid;gap:5cqw;align-items:center;grid-template-columns:1fr 1fr}
.ed .scene>*{min-width:0}.ed .intro{display:grid;justify-items:start;gap:calc(1.5rem * var(--wc-space))}
.ed .intro p{font-size:1.1rem;max-width:39ch}
.ed svg{display:block;width:100%;border-radius:var(--radius-lg);box-shadow:var(--wc-shadow)}
.ed .cards{display:grid;grid-template-columns:repeat(3,1fr);gap:2cqw;margin-top:4cqw}
.ed article{box-shadow:var(--wc-shadow);background:var(--secondary);color:var(--secondary-foreground);border-radius:var(--radius-lg);padding:calc(1.8rem * var(--wc-space))}
.ed .end{background:var(--primary);color:var(--primary-foreground);display:grid;gap:22px}
.ed .end a{text-decoration:underline;text-underline-offset:5px}
.ed.alpine .scene{background:var(--secondary);color:var(--secondary-foreground)}
.ed.alpine :is(h1,h2,h3){font-weight:400;letter-spacing:-.035em}
.ed.alpine svg{border-radius:48% 48% var(--radius-lg) var(--radius-lg);aspect-ratio:4/5}
.ed.press .scene{padding-block:4cqw;grid-template-columns:1.15fr 1fr}
.ed.press h1{font-weight:900;letter-spacing:-.075em;font-size:clamp(2.5rem,7cqw,7rem)}
.ed.press .cards{display:block}.ed.press article{display:grid;grid-template-columns:1fr 3fr 4fr;align-items:center;gap:1rem;border-top:2px solid currentColor}
.ed.pulse .scene{background:radial-gradient(ellipse at top right,color-mix(in srgb,var(--primary) 18%,transparent),transparent 70%)}
.ed.pulse .intro small{border:1px solid currentColor;padding:.4rem .65rem;border-radius:20px}
.ed.pulse article{border:1px solid var(--border)}
@container(max-width:660px){.ed .scene,.ed.press .scene,.ed .cards,.ed.press article{grid-template-columns:1fr;gap:1.5rem}.ed .inner:not(.mast){padding-block:calc(3rem * var(--wc-space))}.ed.alpine svg{aspect-ratio:6/5}.ed.press h1{font-size:12cqw}.ed .mast{flex-wrap:wrap}}
`;
export function editionProject(id: string, name: string): Project {
  const d = editions.find((item) => item.id === id);
  if (!d) throw Error("Unknown edition");
  const project = create(name, d.industry, "blank");
  function layer(label: string, anchor: string, body: string) {
    const source = `import {siteConfig} from "@/config/site"
export default function Section(){
 return <div className="ed ${d!.id}"><style>{${JSON.stringify(base)}}</style>${body}</div>
}`;
    return {
      ...makeBlock("card"),
      label,
      anchor,
      code: source,
      originalCode: source,
    };
  }
  return {
    ...project,
    ...d.design,
    style: "",
    blocks: [
      layer(
        "Masthead",
        "top",
        `<header className="inner mast"><a href="#top">{siteConfig.name}</a><a href="#contact">Contact ↗</a></header>`,
      ),
      layer(
        d.name + " hero",
        "intro",
        `<section className="inner scene"><div className="intro"><small>${d.tag}</small><h1>${d.title}</h1><p>{siteConfig.description || "${d.lead}"}</p><a className="cta" href="#details">${d.cta} ↓</a></div>${d.visual}</section>`,
      ),
      layer(
        d.section,
        "details",
        `<section className="inner"><h2>${d.section}</h2><div className="cards">${d.items.map(([title, body], i) => `<article><small>0${i + 1}</small><h3>${title}</h3><p>${body}</p></article>`).join("")}</div></section>`,
      ),
      layer(
        "Contact",
        "contact",
        `<footer className="inner end"><h2>${d.invitation}</h2>{siteConfig.email && <a href={"mailto:"+siteConfig.email}>{siteConfig.email}</a>}{siteConfig.phone && <a href={"tel:"+siteConfig.phone}>{siteConfig.phone}</a>}<p>{siteConfig.address}</p><small>{siteConfig.copyright}</small><a href="#top">Back to top ↑</a></footer>`,
      ),
    ],
  };
}
