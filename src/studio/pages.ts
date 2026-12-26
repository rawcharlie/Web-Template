import { makeBlock, type Block, type Project, type SitePage } from "./model";

export function safeLink(href: string) {
  return (
    !Array.from(href).some((c) => c.charCodeAt(0) < 32) &&
    /^(?:#|\/(?![\\/])|https?:\/\/|mailto:|tel:)/i.test(href)
  );
}

// category | name | headline | lead | section | entries | action
const catalog = [
  "About|Field Notes|Small team. Long horizons.|We are a landscape practice bringing native gardens back to city streets.|Our roots|2012:A rooftop nursery in Pune and our first hundred saplings.|2017:Our first public park opened on a former parking lot.|Today:Six gardeners share cuttings with schools across the city.|Plan a garden",
  "About|People Office|Meet the makers.|Our partners lead every brief from the first pencil sketch to launch.|Partners|Mira Shah:Strategy and naming · Mumbai|Alex Reed:Identity and type · Bristol|Jo Park:Digital experiences · Seoul|Meet the team",
  "About|Common Thread|Cloth with a memory.|Every piece starts on a family loom in Kutch. We keep the maker’s name on the label.|A letter from our founder|On patience:Our first throw took eleven days to weave. It still lives on my sofa.|On trust:We pay for the yarn before a single length is woven.|On care:Send worn edges back to our studio for a repair.|Write to the workshop",
  "About|Open Ledger|Our year in numbers.|We help local food businesses sell directly to their neighbours. Here is what changed this year.|Annual impact|480:Independent growers supplying nearby kitchens|18 km:Median distance from harvest to delivery|92%:Share of packaging returned for reuse|Request the report",
  "About|Assembly|A studio without walls.|We are a distributed team of designers and engineers building tools for public life.|How we work|Work in public:We share early prototypes with the people who use them.|Write it down:Each project leaves behind a practical handbook.|Make room:Friday mornings are reserved for mentoring.|Collaborate with us",
  "Services|Index Bureau|From name to launch.|Choose a single discipline or bring the whole team into your next release.|Capabilities|Brand strategy:Interviews, market mapping and a positioning workshop.|Visual identity:Art direction, typography, packaging and a usage guide.|Digital product:User flows, prototypes and production-ready components.|Send a brief",
  "Services|Quiet Hours|Take a slower hour.|A neighbourhood treatment room offering one appointment at a time.|Treatment menu|Restore · 30 min:Focused neck and shoulder massage — ₹1,200|Unwind · 60 min:Full body oil massage — ₹2,400|Retreat · 90 min:Massage and guided rest — ₹3,600|Request a time",
  "Services|Blueprint|Your build, step by step.|We manage residential renovations from survey through handover.|Project phases|Survey:We measure the site and agree on the budget ceiling.|Design:Review two layouts with lighting and material samples.|Build:Receive weekly progress photographs and a final walk-through.|Arrange a survey",
  "Services|Signal Lab|Find the friction.|A two-week product audit for teams losing customers during checkout.|What you receive|Journey map:Annotated recordings reveal where shoppers hesitate.|Prototype:A clickable checkout flow ready for usability tests.|Experiment plan:A ranked backlog with metrics for each change.|Book an audit",
  "Services|Counsel|Advice for independent teams.|Direct access to a commercial lawyer for everyday business questions.|Practice areas|Starting a company:Founder agreements and ownership structure.|Working together:Supplier terms and employment contracts.|Protecting work:Licensing agreements and trademark planning.|Request a consultation",
  "Services|Motion Club|Train on your terms.|Build strength with a coach in a small group or a private session.|Class schedule|Mon · 07.00:Strength foundations with Kai · 45 minutes|Wed · 18.00:Mobility with Tara · 30 minutes|Sat · 09.00:Outdoor conditioning with Sam · 60 minutes|Reserve a place",
  "Home|Summit House|Sleep above the clouds.|Three cedar cabins on a quiet ridge. Wake to the sound of the river below.|Your stay|The cabins:Private decks, warm linen and a wood stove.|The kitchen:Breakfast baskets arrive at eight each morning.|The trails:Borrow a map for the waterfall loop.|Check availability",
  "Home|Orbit Finance|Know your runway.|A cash planning workspace for founders who want to see next quarter before they hire.|Inside the dashboard|Connect:Bring invoices and recurring expenses into one view.|Forecast:Model new salaries against expected payments.|Share:Send investors a read-only monthly update.|Join the beta",
  "Portfolio|Afterimage|Selected works.|Independent art direction for print, spaces and moving images.|Project archive|Forma:Exhibition graphics · Milan, 2025|Offset:Book design · Delhi, 2024|Lightwell:Title sequence · Berlin, 2023|Request a folio",
  "Case study|Turnaround|A faster first order.|We redesigned the first purchase for a wholesale marketplace serving independent shops.|Inside the project|Challenge:Buyers had to search by internal stock number.|Intervention:We tested a visual catalogue with twelve retailers.|Result:Median order time dropped from sixteen minutes to six.|Discuss a similar project",
  "Pricing|Meter|Room to grow.|Monthly editing support for creators. Pick a plan based on your publishing rhythm.|Editing plans|Solo · $90:Two short edits and one round of revisions.|Studio · $240:Six edits with captions and cover images.|Network · $480:Twelve edits and priority turnaround.|Choose a plan",
  "Contact|Open Desk|What are you working on?|Share a rough idea, a deadline or a project you admire. We reply within two working days.|Ways to connect|New business:Include your audience, timeline and budget range.|Press:Request a media kit or a founder interview.|Visits:Our studio welcomes visitors by appointment on Fridays.|Start an email",
  "Careers|Next Seat|Join the crew.|Build better tools for independent musicians with a team spread across four time zones.|Open roles|Product designer:Full time · Remote, Europe|Audio engineer:Full time · London, hybrid|Community lead:Part time · Remote, India|Send your portfolio",
  "Journal|Sunday Press|The city issue.|Dispatches on architecture, street life and small urban rituals.|In this edition|Before the market opens:At four each morning, the flower sellers turn an empty square into a maze of marigolds.|A seat in the shade:A bench under a rain tree became the neighbourhood chess club.|Last train home:When the ticket shutters close, a tea stall stays open for the cleaning crew.|Pitch a story",
  "FAQ|Help Desk|How can we help?|Quick answers for ordering, delivery and returns from our workshop.|Common questions|When will my piece ship?:Made-to-order pieces leave our workshop in ten working days.|Can I change my address?:Email us with your order number before dispatch.|Do you accept returns?:Unused standard pieces can be returned within fourteen days.|Ask another question",
  "Events|Frequency|An evening of sound.|Live sets and listening sessions in a converted textile mill. Saturday 14 November, Hall B.|Running order|17.00:Doors open and record exchange|18.30:Listening session with Mira Vale|20.00:Live ensemble and closing set|Join the guest list",
  "Menu|Olive Table|Tonight at the table.|A short coastal menu written each morning after the boats return.|Dinner menu|To begin:Charred peppers, whipped feta and mint · ₹380|From the sea:Grilled catch, lemon rice and fennel · ₹820|Something sweet:Orange cake with thick yoghurt · ₹290|Request a table",
  "Shop|Kiln Editions|Objects for daily use.|A limited run of hand-thrown stoneware, glazed and fired in our backyard kiln.|Spring collection|Dawn cup:Speckled porcelain · 180 ml · ₹900|Tide bowl:Satin blue stoneware · 24 cm · ₹1,600|Dune jug:Unglazed terracotta · 1 litre · ₹2,400|Enquire about stock",
  "Landing|Type School|Make type move.|A live weekend class for graphic designers learning motion through kinetic lettering.|Course outline|Day one:Draw a modular alphabet and build a timing chart.|Day two:Animate a short phrase with rhythm and easing.|Critique:Leave with a looping poster and individual feedback.|Request a seat",
];
const schemes = [
  "f7f1df 183b32 e98242 b3c89a landscape split steps",
  "eeeefc 201934 f85e36 b6a6fa orbit banner cards",
  "502718 fce9ce f78557 d69268 weave reverse letter",
  "102232 eafffb 93f3bf 5684fb bars center stats",
  "fcf7ef 24221e cf4229 f2d384 stairs poster list",
  "171717 f7f5ec ddff57 8a83ec wave split fold",
  "fff3ee 56283b ed9588 d8b4d2 flower reverse menu",
  "122ca2 f2f4ff 79e8fe 697fff stairs poster steps",
  "eff4ff 14285b ff875c 87afff orbit center cards",
  "f4f1e9 293631 b78954 b0b99b weave banner fold",
  "edff50 16261c f65923 a7cba7 bars reverse list",
  "143a3a f8ebd1 fec267 64a799 landscape banner cards",
  "0d1020 e3e7fa b0ffdc 656bff bars split steps",
  "ff572a 25160f fce9cc d9a3ed orbit poster gallery",
  "f6eddb 222854 e95a30 f6bd47 stairs reverse letter",
  "efecff 251953 704dff c6b4fe wave banner cards",
  "102c26 fcf9e7 ffc09a 71ae89 flower center list",
  "f7dcec 392848 ff6b38 b4a1f7 weave split list",
  "f6f1e5 31281d b33e28 e5b376 landscape poster letter",
  "e6f6f6 162647 337fff 88d7cc orbit reverse fold",
  "24083c fef3fb ff7756 a862ec wave poster menu",
  "f9efd7 303d23 e56338 a0ad73 flower split menu",
  "ece2d6 392412 cd7f5b 94acba vase banner gallery",
  "111112 fffff2 ff466c f8db35 stairs center steps",
];
export const pages = catalog.map((s, index) => {
  const [kind, name, title, lead, section, ...rest] = s.split("|");
  const [paper, ink, hot, cool, art, hero, body] = schemes[index].split(" ");
  return {
    kind,
    name,
    title,
    lead,
    section,
    action: rest.pop()!,
    entries: rest.map((r) => r.split(":")),
    paper,
    ink,
    hot,
    cool,
    art,
    hero,
    body,
    index,
  };
});
export type Design = (typeof pages)[number];
function print(d: Design, variant = 0) {
  const [a, b, c] = [d.hot, d.cool, d.ink].map((x) => "#" + x);
  const repeat = (n: number, draw: (i: number) => string) =>
    Array.from({ length: n }, (_, i) => draw(i)).join("");
  const drawing: Record<string, () => string> = {
    landscape: () =>
      `<circle cx="305" cy="84" r="60" fill="${a}"/><path fill="${b}" d="M0 180L128 38L225 147L278 114L420 217V300H0Z"/><path fill="${c}" d="M0 136Q95 322 420 104V300H0Z"/><path fill="${a}" d="M185 212Q350 222 213 246T260 300H100Q75 273 186 251T185 212"/>`,
    orbit: () =>
      repeat(
        18,
        (i) =>
          `<ellipse cx="210" cy="150" rx="160" ry="66" transform="rotate(${i * 10} 210 150)" fill="none" stroke="${i < 9 ? a : c}" strokeWidth="4"/>`,
      ),
    flower: () =>
      repeat(
        12,
        (i) =>
          `<ellipse cx="210" cy="77" rx="34" ry="75" fill="${i % 3 ? a : b}" transform="rotate(${i * 30} 210 150)"/>`,
      ) + `<circle cx="210" cy="150" r="42" fill="${c}"/>`,
    weave: () =>
      repeat(
        48,
        (i) =>
          `<path transform="translate(${(i % 8) * 54} ${Math.floor(i / 8) * 54}) rotate(${((i + Math.floor(i / 8)) % 4) * 90} 27 27)" d="M0 0A54 54 0 0 1 54 54H0Z" fill="${[a, b, c][i % 3]}"/>`,
      ),
    bars: () =>
      repeat(
        12,
        (i) =>
          `<rect x="${i * 35}" y="${235 - i * 16 + 30 * Math.sin(i * 1.6)}" width="30" height="300" rx="14" fill="${i % 3 ? a : b}"/>`,
      ),
    stairs: () =>
      repeat(
        10,
        (i) =>
          `<path transform="translate(${i * 29} ${200 - i * 20})" fill="${i % 2 ? a : b}" d="M0 0L90 0L141 42H51V300H0Z"/>`,
      ),
    wave: () =>
      repeat(
        22,
        (i) =>
          `<path d="M-10 ${10 + i * 8} C145 380 230 -140 430 ${120 + i * 8}" fill="none" stroke="${i % 5 ? a : b}" strokeWidth="5"/>`,
      ),
    vase: () =>
      `<ellipse cx="210" cy="279" rx="164" ry="15" fill="${c}"/><path fill="${a}" d="M148 22H272Q220 76 299 138Q360 201 255 279H165Q60 201 121 138Q200 76 148 22"/><ellipse cx="210" cy="22" rx="62" ry="12" fill="${c}"/><path d="M115 168Q210 235 305 168" stroke="${b}" strokeWidth="24" fill="none"/>`,
  };
  return `<svg aria-hidden="true" viewBox="0 0 420 300"><g transform="rotate(${variant * 12} 210 150)">${drawing[d.art]()}</g></svg>`;
}
export function renderDesign(
  d: Design,
  part?: NonNullable<Block["design"]>["part"],
) {
  const id = "folio" + d.index;
  const serif = ["landscape", "flower", "vase", "weave"].includes(d.art);
  const css = `.${id}{background:#${d.paper};color:#${d.ink};container-type:inline-size;overflow-wrap:anywhere;font:16px/1.5 Arial,sans-serif;text-align:left}
.${id} *{box-sizing:border-box}
.${id} :is(h1,h2,h3,p){color:inherit;margin:0;padding:0}
.${id} :is(header,footer){display:flex;align-items:center;justify-content:space-between;gap:20px;padding:2.6cqw 0;margin:0 5cqw;border-bottom:1px solid currentColor}
.${id} small{font:600 clamp(10px,1.2cqw,15px) monospace;letter-spacing:.13em;text-transform:uppercase}
.${id} b{font-size:clamp(16px,2cqw,28px);letter-spacing:-.04em}
.${id} .heroBox{display:grid;align-items:center;grid-template-columns:1fr 1fr;gap:4cqw;padding:5cqw}
.${id} svg{display:block;width:100%;height:auto;overflow:hidden}
.${id} :is(h1,h2,h3,summary){font-family:${serif ? "Georgia,serif" : "Arial,sans-serif"};font-weight:${serif ? 400 : 700};letter-spacing:-.055em;line-height:1.03;text-wrap:balance}
.${id} h1{font-size:7.1cqw}
.${id} p{font-size:clamp(15px,1.75cqw,23px);max-width:54ch;margin-top:1.4em;line-height:1.5}
.${id} .reverse svg{grid-area:1/1}
.${id} .poster{grid-template-columns:2fr 1fr;align-items:end}
.${id} .poster h1{font-size:9cqw;text-transform:uppercase}
.${id} .banner{display:flex;flex-direction:column}
.${id} .banner>div{display:grid;grid-template-columns:3fr 2fr;align-items:center;gap:6cqw;width:100%}
.${id} .banner svg{height:26cqw;background:#${d.cool}33}
.${id} .center{display:flex;flex-direction:column;text-align:center;padding-inline:10cqw}
.${id} .center p{margin-inline:auto}
.${id} .center svg{width:40%;order:-1}
.${id} .folioBody{padding:4cqw 5cqw 7cqw}
.${id} h2{font-size:clamp(28px,4.4cqw,74px);margin-bottom:3cqw}
.${id} :is(h3,summary){font-size:clamp(21px,2.7cqw,42px)}
.${id} :is(article,details){padding:2.5cqw 0;border-top:1px solid currentColor}
.${id} summary{cursor:pointer}
.${id} .items:is(.cards,.steps,.stats,.gallery){display:grid;grid-template-columns:repeat(3,1fr);gap:2cqw}
.${id} .cards article{border:0;background:#${d.cool}30;padding:2.5cqw;border-radius:2cqw}
.${id} .cards article:nth-child(2){background:#${d.hot}30}
.${id} .stats h3{font-size:6cqw}
.${id} .steps h3:before{content:attr(data-number);display:block;font:normal 1rem monospace;padding-bottom:4cqw}
.${id} :is(.menu,.list) article{display:grid;grid-template-columns:2fr 3fr;align-items:baseline;gap:3cqw}
.${id} .menu article{text-align:right;border-top-style:dashed}
.${id} .menu h3{text-align:left;font-style:italic}
.${id} :is(.menu,.list) p{margin:0}
.${id} .letter{margin-left:28%;max-width:680px}
.${id} .letter p{font:normal clamp(18px,2.2cqw,30px)/1.5 Georgia,serif}
.${id} .gallery svg{background:#${d.cool}44;margin-bottom:2cqw}
.${id} footer{border-top:1px solid;border-bottom:0;flex-wrap:wrap;padding:4cqw 0}
.${id} a{background:#${d.ink};color:#${d.paper};text-decoration:none;padding:14px 22px;border-radius:${serif ? 50 : 4}px;font-weight:bold}
.${id} a:hover{text-decoration:underline}
@container(max-width:650px){
.${id} :is(header,footer){padding-block:22px}
.${id} .heroBox,.${id} .banner>div,.${id} .items:is(.cards,.steps,.stats,.gallery),.${id} :is(.list,.menu) article{display:flex;flex-direction:column;align-items:stretch;gap:18px;text-align:left}
.${id} .heroBox{padding-block:32px}
.${id} :is(.heroBox,.poster) h1{font-size:12cqw}
.${id} .center svg{width:65%;margin:auto}
.${id} .banner svg{height:auto}
.${id} .letter{margin:0}
.${id} :is(article,details),.${id} .cards article{padding:20px 8px}
.${id} .stats h3{font-size:13cqw}
}`;
  const rows = d.entries
    .map(([title, copy], i) =>
      d.body === "fold"
        ? `<details><summary>${title}</summary><p>${copy}</p></details>`
        : `<article>${d.body === "gallery" ? print({ ...d, art: [d.art, "flower", "weave"][i] }, i) : ""}<h3 data-number="0${i + 1}">${title}</h3><p>${copy}</p></article>`,
    )
    .join("\n");
  const sections = {
    intro: `<header><b>✳ BRAND_NAME</b><small>${d.kind}</small></header>
<div class="heroBox ${d.hero}"><div><h1>${d.title}</h1><p>${d.lead}</p></div>${print(d)}</div>`,
    body: `<div class="folioBody"><h2>${d.section}</h2><div class="items ${d.body}">${rows}</div></div>`,
    action: `<footer><span>BRAND_EMAIL</span><a href="mailto:BRAND_EMAIL">${d.action} ↗</a></footer>`,
  };
  const body = `<section class="${id}">${part ? sections[part] : Object.values(sections).join("\n")}</section>`;
  const html = `<!doctype html><style>body{margin:0}${css}</style>${body.replace("BRAND_NAME", d.name).replaceAll("BRAND_EMAIL", "hello@example.com").replaceAll("strokeWidth", "stroke-width")}`;
  const code = `"use client"
import { siteConfig } from "@/config/site"
export default function PageDesign(){
return <>
<style>{${JSON.stringify(css)}}</style>
${body.replaceAll('class="', 'className="').replace("BRAND_NAME", "{siteConfig.name}").replace('"mailto:BRAND_EMAIL"', '{"mailto:"+(siteConfig.email||"hello@example.com")}').replace("BRAND_EMAIL", '{siteConfig.email||"hello@example.com"}')}
</>
}`;
  return { html, code };
}
export function designBlock(d: Design) {
  return {
    ...makeBlock("card"),
    label: d.kind + " · " + d.name,
    code: renderDesign(d).code,
  };
}

function variation(
  index: number,
  kind: string,
  name: string,
  title: string,
  lead: string,
  section: string,
  entries: string[],
  action: string,
): Design {
  return {
    ...pages[index],
    kind,
    name,
    title,
    lead,
    section,
    entries: entries.map((x) => x.split("|")),
    action,
  };
}
// Existing saved blocks reference these designs by index. New pages start empty.
export const templates: Design[] = [
  pages[0],
  pages[1],
  pages[2],
  pages[5],
  pages[6],
  pages[7],
  variation(
    12,
    "Skills",
    "Toolbox",
    "From sketch to software.",
    "I design interfaces and build the systems that keep them consistent.",
    "Technical toolkit",
    [
      "TypeScript|Typed APIs and accessible React applications.",
      "Figma|Prototypes, tokens and component libraries.",
      "Playwright|Browser tests for the journeys customers use most.",
    ],
    "Discuss a build",
  ),
  variation(
    4,
    "Skills",
    "Working Methods",
    "How I solve problems.",
    "I turn customer conversations into prototypes that teams can put to the test.",
    "Research practice",
    [
      "Interviews|Planning, recruiting and facilitating user interviews.",
      "Mapping|Tracing the gaps between digital and in-person services.",
      "Testing|Moderated usability sessions with real customers.",
    ],
    "Plan a study",
  ),
  variation(
    9,
    "Skills",
    "Print Room",
    "Made by hand.",
    "My practice moves between the composing table and the printing press.",
    "Craft disciplines",
    [
      "Lettering|Custom alphabets for shop windows and book covers.",
      "Screen printing|Hand-pulled editions in up to four colours.",
      "Binding|Stitched books and small-run exhibition catalogues.",
    ],
    "Request samples",
  ),
  { ...pages[13], kind: "Projects" },
  variation(
    8,
    "Projects",
    "Product Lab",
    "Things I’ve shipped.",
    "Three small tools that grew out of everyday frustrations.",
    "Live products",
    [
      "Ledger|An invoice tracker for freelancers with irregular income.",
      "Local Loop|A shared calendar for neighbourhood workshops.",
      "Margin|An offline reading list with searchable notes.",
    ],
    "Talk about a project",
  ),
  variation(
    11,
    "Projects",
    "Site Archive",
    "Built for the landscape.",
    "A selection of low-impact homes designed around existing trees and water.",
    "Recent buildings",
    [
      "Courtyard house|Pune · A shaded home around a mature mango tree.",
      "River studio|Goa · A ceramics workshop above the flood line.",
      "Hill retreat|Coorg · Two rooms connected by a covered path.",
    ],
    "Request a portfolio",
  ),
  variation(
    23,
    "Experience",
    "Progression",
    "A decade in design.",
    "My path from independent illustrator to product design lead.",
    "Career timeline",
    [
      "2022 — Now|Lead designer at Orbit, building a design team across three cities.",
      "2018 — 2022|Product designer at Plain, focused on tools for teachers.",
      "2015 — 2018|Illustrator for independent magazines and publishers.",
    ],
    "Request my CV",
  ),
  variation(
    18,
    "Experience",
    "Residencies",
    "Learning in the field.",
    "Research fellowships and residencies exploring the changing city.",
    "Selected appointments",
    [
      "Lisbon · 2025|Mapped the informal economy of the riverside markets.",
      "Kochi · 2023|Recorded oral histories with local boat builders.",
      "Kyoto · 2021|Studied repair practices in family workshops.",
    ],
    "Invite me to speak",
  ),
  variation(
    3,
    "Experience",
    "In Numbers",
    "Building engineering teams.",
    "I help growing companies develop reliable software and support new engineers.",
    "Leadership record",
    [
      "8 years|Leading engineering teams in healthcare and finance.",
      "24|Developers mentored through their first production release.",
      "3 teams|Built from the first hire through independent delivery.",
    ],
    "Request references",
  ),
  pages[16],
  variation(
    17,
    "Contact",
    "Studio Visits",
    "Come by the studio.",
    "Our print room is open for workshops, commissions and visits by appointment.",
    "Plan your visit",
    [
      "Location|12 Market Lane, Pune. Enter through the blue courtyard door.",
      "Hours|Tuesday to Saturday, 10 am to 5 pm.",
      "Access|Step-free entrance and bicycle parking in the courtyard.",
    ],
    "Arrange a visit",
  ),
  variation(
    20,
    "Contact",
    "Bookings",
    "Let’s set a date.",
    "Booking live performances, talks and creative workshops for the coming season.",
    "Booking guide",
    [
      "Performances|Send the venue, audience size and proposed date.",
      "Workshops|Include the age group, space and available materials.",
      "Press|Tell us your deadline and preferred interview format.",
    ],
    "Send an enquiry",
  ),
].map((d, index) => ({ ...d, index: index + 100 }));

export function templateBlocks(d: Design): Block[] {
  return (["intro", "body", "action"] as const).map((part, i) => ({
    ...makeBlock("card"),
    label: [d.name + " intro", d.section, "Get in touch"][i],
    design: { index: d.index, part },
  }));
}
export function designExample(b: Block) {
  const { index, part } = b.design!;
  const d = templates.find((x) => x.index === index);
  if (!d) throw Error("Unknown page template");
  const fields: Record<string, string> = {};
  function field(name: string, value: string) {
    fields[name] = value;
    return "FIELD_" + Object.keys(fields).length + "_END";
  }
  const data = { ...d };
  if (part === "intro") {
    data.title = field("Headline", d.title);
    data.lead = field("Introduction", d.lead);
  }
  if (part === "body") {
    data.section = field("Heading", d.section);
    data.entries = d.entries.map(([title, text], i) => [
      field("Title " + (i + 1), title),
      field("Description " + (i + 1), text),
    ]);
  }
  if (part === "action") data.action = field("Button", d.action);
  let source = renderDesign(data, part).code;
  if (part === "action" && b.props.actionHref && safeLink(b.props.actionHref)) {
    source = source.replace(
      'href={"mailto:"+(siteConfig.email||"hello@example.com")}',
      () => "href={" + JSON.stringify(b.props.actionHref) + "}",
    );
  }
  const code = source.replace(/FIELD_(\d+)_END/g, (_, i) => {
    const key = Object.keys(fields)[Number(i) - 1];
    return "{" + JSON.stringify(b.props[key] ?? fields[key]) + "}";
  });
  return {
    code,
    fields,
    jsx: code,
    imports: 'import {siteConfig} from "@/config/site"',
  };
}

export function blankPage(name: string): SitePage {
  const title = name.trim();
  return {
    title,
    slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    blocks: [],
  };
}

export function sitePages(p: Project): SitePage[] {
  const list = [
    { ...(p.activePage ?? { slug: "", title: "Home" }), blocks: p.blocks },
    ...(p.otherPages ?? []),
  ].sort((a, b) => a.slug.localeCompare(b.slug));
  if (
    list[0].slug !== "" ||
    new Set(list.map((x) => x.slug)).size !== list.length
  )
    throw Error("Pages need a home page and unique routes.");
  return list;
}
export function openPage(list: SitePage[], slug: string): Partial<Project> {
  const page = list.find((x) => x.slug === slug);
  if (!page) throw Error("Page not found");
  return {
    activePage: { slug, title: page.title, ...(page.language?{language:page.language}:{}) },
    blocks: page.blocks,
    otherPages: list.filter((x) => x !== page),
  };
}
export function selectedSite(p: Project, slugs: string[]): Project {
  const list = sitePages(p).filter((x) => slugs.includes(x.slug));
  if (!list.length) throw Error("Choose at least one page.");
  return {
    ...p,
    ...openPage(list, list[0].slug),
    otherPages: list.slice(1),
    activePage: {
      title: list[0].title,
      slug: "",
      ...(list[0].language ? { language: list[0].language } : {}),
    },
  };
}
