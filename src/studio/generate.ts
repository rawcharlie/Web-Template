import {
  library,
  kits,
  links,
  theme,
  warnings,
  checklist,
  type Block,
  type Project,
} from "./model";
import { effectsSource, styles } from "./effects";
import { buildNextProjectScaffold } from "@/lib/project-scaffold";
const json = JSON.stringify;
export type Files = Record<string, string>;
export const alias = (path: string) =>
  path.replace(/^src\//, "@/").replace(/\.tsx?$/, "");

export function example(b: Block, p?: Project, linked = false) {
  const item = library[b.id];
  const fields: Record<string, string> = {};
  let jsx = item.usageExample;
  let state = "",
    extra = "";
  const add = (label: string, value: string) => {
    let key = label;
    for (let i = 2; key in fields; i++) key = label + " " + i;
    fields[key] = value;
    return b.props[key] ?? value;
  };
  if (b.id === "button")
    jsx =
      '<Button variant="primary" size="md" pill leftIcon={<Plus className="h-4 w-4" />}>Create project</Button>';
  if (b.id === "toast") {
    jsx = "<ToastProvider><Notify /></ToastProvider>";
    extra =
      'function Notify(){const {toast}=useToast();return <button onClick={()=>toast({title:"Copied"})}>Show notification</button>}';
  }
  if (b.id === "pagination") state = "const [page,setPage]=useState(1)";
  if (["dialog", "sheet", "animated-hamburger"].includes(b.id)) {
    state = "const [open,setOpen]=useState(false)";
    if (b.id !== "animated-hamburger")
      jsx =
        " <><button onClick={()=>setOpen(true)}>Open " +
        item.name +
        "</button>" +
        jsx +
        "</>";
  }
  if (b.id === "split-hero")
    jsx =
      '<SplitHero title="Make a lasting impression" description="Discover what we do." primaryCta={{label:"Get in touch",href:"#contact"}} media={<img src="" alt="Cover" />} />';
  if (b.id === "contact-section")
    jsx =
      '<ContactSection title="Get in touch" email="hello@example.com" phone="" address="" onSubmit={async data=>{const res=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});if(!res.ok)throw Error("Delivery failed")}} />';
  if (p) {
    if (b.id === "minimal-navbar")
      jsx =
        '<MinimalNavbar brand="Company" links={[{label:"Services",href:"#services"},{label:"FAQ",href:"#faq"}]} ctaLabel="Contact" ctaHref="#contact" />';
    if (b.id === "minimal-footer")
      jsx =
        '<MinimalFooter brand="Company" links={[{label:"Contact",href:"#contact"}]} copyright="Copyright" />';
    if (b.id === "services-grid")
      jsx =
        '<ServicesGrid title="Our services" services={[' +
        kits[p.industry]
          .map(
            (n) => '{title:"' + n + '",description:"Contact us for details."}',
          )
          .join(",") +
        "]} />";
    if (b.id === "gradient-hero")
      jsx =
        '<GradientHero eyebrow="Welcome" title="Welcome" description="Explore our services" primaryCta={{label:"Contact us",href:"#contact"}} />';
    if (b.id === "centered-hero")
      jsx =
        '<CenteredHero badge="Featured" title="Welcome" description="Discover our work and get in touch." primaryCta={{label:"Get in touch",href:"#contact"}} />';
    if (b.id === "faq-section")
      jsx =
        '<FaqSection title="Frequently asked questions" items={[{id:"1",question:"How do I get started?",answer:"Send an enquiry below and we will get back to you."}]} variant="accordion" />';
  }
  const bindings: Record<string, string> = {
    brand: "name",
    clinicName: "name",
    restaurantName: "name",
    propertyName: "name",
    ownerName: "name",
    workspaceName: "name",
    brandName: "name",
    companyName: "name",
    productName: "name",
    storeName: "name",
    copyright: "copyright",
    whatsappNumber: "whatsappNumber",
    email: "email",
    phone: "phone",
    address: "address",
    ...(["centered-hero", "gradient-hero"].includes(b.id)
      ? {
          title: "name",
          ...(p?.description ? { description: "description" } : {}),
        }
      : {}),
  };
  let usesConfig = false;
  const defaults: Record<string, string> = p
    ? {
        brand: p.name,
        clinicName: p.name,
        restaurantName: p.name,
        propertyName: p.name,
        workspaceName: p.name,
        ownerName: p.name,
        brandName: p.name,
        companyName: p.name,
        productName: p.name,
        storeName: p.name,
        copyright: "© " + new Date().getFullYear() + " " + p.name,
        email: p.email,
        phone: p.phone,
        address: p.address,
        whatsappNumber: (p.integration.WhatsApp || p.phone).replace(/\D/g, ""),
        src: p.integration.Cloudinary || p.logo,
        ...(["centered-hero", "gradient-hero"].includes(b.id)
          ? {
              title: p.name,
              badge: p.industry,
              description:
                p.description || "Discover our work and get in touch.",
            }
          : {}),
      }
    : {};
  // Only parse our trusted registry literals. Insert user text as JS string expressions once.
  jsx = jsx.replace(
    /(\w+)(=|:\s*)"([^"]*)"|>([^<>{}\n][^<>{}]*?)</g,
    (m, key, sep, value, text) => {
      if (text !== undefined)
        return text.trim() ? ">{" + json(add("Text", text.trim())) + "}<" : m;
      if (
        ["className", "id", "value", "name", "type", "key", "method"].includes(
          key,
        )
      )
        return m;
      const val = add(key, defaults[key] ?? value);
      if (
        linked &&
        bindings[key] &&
        !Object.hasOwn(b.props, key) &&
        sep === "="
      ) {
        usesConfig = true;
        return key + "={siteConfig." + bindings[key] + "}";
      }
      if (
        (/href$/i.test(key) || key === "src") &&
        /^\s*(javascript|vbscript):/i.test(val)
      )
        return key + sep + '""';
      if (key === "src" && !val) return "src={undefined}";
      return key + sep + (sep === "=" ? "{" + json(val) + "}" : json(val));
    },
  );
  if (b.id === "button" && b.props.square === "true")
    jsx = jsx.replace(" pill leftIcon", " leftIcon");
  const names = new Set(
    [...jsx.replace(/"(?:\\.|[^"\\])*"/g, "").matchAll(/<([A-Z]\w*)/g)].map(
      (x) => x[1],
    ),
  );
  const imports = [];
  if (usesConfig) imports.push('import {siteConfig} from "@/config/site"');
  if (state) imports.push('import {useState} from "react"');
  for (const [n, mod] of [
    ["Plus", "lucide-react"],
    ["Button", "@/components/ui/button"],
    ["Card", "@/components/ui/card"],
  ]) {
    if (names.has(n) && mod !== alias(item.sourcePath)) {
      imports.push(`import { ${n} } from "${mod}"`);
      names.delete(n);
    }
  }
  if (b.id === "toast") {
    names.delete("Notify");
    names.add("useToast");
  }
  imports.push(
    `import { ${[...names].join(", ")} } from "${alias(item.sourcePath)}"`,
  );
  const code = `"use client"
${imports.join("\n")}
${extra}
export default function Block(){
 ${state}
 return (${jsx})
}`;
  return { fields, jsx, imports: imports.join("\n"), code };
}

import { gather, packages, rewrite } from "./modules";
export { gather, references } from "./modules";
import { assertClean, keyOf, uniqueAnchors } from "./identity";
export function site(p: Project) {
  return {
    name: p.name,
    copyright: "© " + new Date().getFullYear() + " " + p.name,
    whatsappNumber: (p.integration.WhatsApp || p.phone).replace(/\D/g, ""),
    email: p.email,
    phone: p.phone,
    address: p.address,
    description: p.description,
    website: p.website,
    logo: p.logo,
    links: links(p),
  };
}
export function portable(p: Project, b: Block) {
  return (
    b.code?.replace(
      /import\s*\{\s*siteConfig\s*\}\s*from\s*["']@\/config\/site["'];?/,
      () => "const siteConfig = " + json(site(p)) + ";",
    ) ?? example(b, p).code
  );
}
export function compose(p: Project, files: Files) {
  const visible = uniqueAnchors(p.blocks.filter((b) => !b.hidden));
  const parts: Files = {};
  const imports: string[] = [],
    elements: string[] = [];
  visible.forEach((b, i) => {
    parts["src/blocks/" + keyOf(b) + ".tsx"] =
      b.code ?? example(b, p, true).code;
    imports.push(`import Block${i} from "@/blocks/${keyOf(b)}"`);
    elements.push(
      `<div data-layer={${json(b.uid)}} id={${json(b.anchor || undefined)}} className="wc-block wc-${(b.visibility || "All").toLowerCase()} wc-${b.motion || "None"}" data-bg={${json(b.background)}} style={{animationDuration:"${b.duration ?? 600}ms",animationDelay:"${b.delay ?? 0}ms",animationFillMode:"both",paddingBlock:${b.space},"--mobile-space":"${b.mobileSpace ?? b.space}px","--block-bg":${json(b.background)},textAlign:${json(b.align && b.align !== "Default" ? b.align.toLowerCase() : undefined)}} as React.CSSProperties}><Block${i}/></div>`,
    );
  });
  const config = site(p);
  const layers = styles(p),
    styled = Object.keys(layers).length > 0;
  if (styled) {
    parts["src/blocks/effects.tsx"] = effectsSource;
    imports.push('import Effects from "@/blocks/effects"');
  }
  parts["src/config/site.ts"] =
    "export const siteConfig = " + json(config, null, 2);
  parts["src/app/page.tsx"] = `import {siteConfig} from "@/config/site"
${imports.join("\n")}
export default function Page(){return <main>
${styled ? "<Effects layers={" + json(layers) + "} />" : ""}
{siteConfig.logo && <img src={siteConfig.logo} alt={siteConfig.name} style={{maxWidth:160,maxHeight:68,margin:"16px auto"}}/>}
${elements.join("\n")}
{siteConfig.links.length>0 && <nav style={{display:"flex",justifyContent:"center",flexWrap:"wrap",gap:20,padding:20}}>{(siteConfig.links as string[][]).map(([label,url])=><a key={label} href={url}>{label}</a>)}</nav>}
</main>}`;
  const resolved = Object.fromEntries(
    Object.entries(files).map(([path, content]) => [
      path,
      p.overrides[path] ?? content,
    ]),
  );
  return {
    ...parts,
    ...gather(
      { ...resolved, "src/config/site.ts": parts["src/config/site.ts"] },
      Object.values(parts).filter((_, i) => i < visible.length),
    ),
  };
}
export function archive(
  p: Project,
  files: Files,
  css: string,
  partial = false,
) {
  assertClean(p);
  const sources: Files = compose(p, files);
  const deps = packages(
    Object.entries(sources)
      .filter(([k]) => /\.[jt]sx?$/.test(k))
      .map(([, v]) => v),
  );
  const scope =
    p.uid + "-" + (p.blocks.length === 1 ? keyOf(p.blocks[0]) : "page");
  const root = "webcraft-" + p.uid.slice(0, 8);
  const analytics = p.integration.Analytics;
  const ga = /^G-[A-Z0-9]+$/.test(analytics)
    ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${analytics}"/><script dangerouslySetInnerHTML={{__html:"window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${analytics}');"}}/>`
    : "";
  const provider = ["supabase", "resend"].includes(p.integration.provider)
    ? p.integration.provider
    : "webhook";
  const scaffold = buildNextProjectScaffold(root, p.name, deps).map((f) =>
    f.path.endsWith(".env.example")
      ? {
          ...f,
          content: f.content.replace(
            "CONTACT_PROVIDER=webhook",
            "CONTACT_PROVIDER=" + provider,
          ),
        }
      : f,
  );
  if (!partial && provider === "supabase")
    sources["inquiries.sql"] =
      "create table public.inquiries (id bigint generated always as identity primary key, name text not null, email text not null, message text not null, created_at timestamptz default now());\nalter table public.inquiries enable row level security;\nrevoke all on public.inquiries from anon, authenticated;\ngrant insert on public.inquiries to service_role;";
  if (!partial) {
    sources["src/app/layout.tsx"] = `import "./globals.css"
import {siteConfig} from "@/config/site"
export const metadata={title:siteConfig.name,description:siteConfig.description}
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" className="${p.dark ? "dark" : "light"}"><body>{children}${ga}</body></html>}`;
    sources["src/app/globals.css"] = css + "\n" + theme(p);
  } else {
    sources["src/blocks/assembled-page.tsx"] = sources["src/app/page.tsx"];
    delete sources["src/app/page.tsx"];
    for (const [path, src] of Object.entries(sources)) {
      const target = path.replace(/^src\//, "src/webcraft/" + scope + "/");
      sources[target] = /\.[jt]sx?$/.test(path)
        ? rewrite(src, (s) => s.replace(/^@\//, "@/webcraft/" + scope + "/"))
        : src;
      delete sources[path];
    }
    sources["webcraft-" + scope + ".css"] = css + "\n" + theme(p);
  }
  const issues = [
    ...warnings(p),
    ...checklist.filter((x) => !p.checks.includes(x)),
  ];
  sources["webcraft.manifest.json"] = json(
    {
      version: 2,
      dependencies: deps,
      scope,
      project: p.name,
      blocks: p.blocks
        .filter((b) => !b.hidden)
        .map((b) => ({ id: b.id, revision: library[b.id].addedAt })),
      files: Object.keys(sources),
      issues,
    },
    null,
    2,
  );
  sources["README.md"] =
    "# " +
    p.name +
    "\n\n" +
    (partial
      ? "Merge src into a Next.js app with @/* mapped to src/*. Review existing files first. Merge webcraft-theme.css into Tailwind 4 CSS. Install lucide-react clsx tailwind-merge motion tw-animate-css. Import the assembled page from @/blocks/assembled-page. Provide POST /api/contact for contact blocks."
      : "Run npm install then npm run dev. Copy .env.example to .env.local. Choose webhook (CONTACT_WEBHOOK_URL), resend (API key, verified sender and recipient) or supabase (project URL, server secret and inquiries table). Keep secrets on the server. POST accepts name, email and message. Use a server endpoint that responds with 2xx on acceptance. Add spam protection before deployment.") +
    "\n\n## Review before launch\n" +
    issues.map((s) => "- " + s).join("\n") +
    "\n" +
    p.blocks.flatMap((b) => library[b.id].setupSteps || []).join("\n");
  if (partial) {
    for (const file of ["README.md", "webcraft.manifest.json"]) {
      sources[scope + "-" + file] = sources[file]
        .replace("webcraft-theme.css", "webcraft-" + scope + ".css")
        .replace(
          "@/blocks/assembled-page",
          "@/webcraft/" + scope + "/blocks/assembled-page",
        )
        .replace(
          "lucide-react clsx tailwind-merge motion tw-animate-css",
          [...deps, "tw-animate-css"].join(" "),
        );
      delete sources[file];
    }
  }
  return [
    ...(partial
      ? []
      : scaffold.map((f) =>
          f.path.endsWith(".env.example") && /^https?:\/\/\S+$/.test(p.website)
            ? {
                ...f,
                content: f.content.replace(
                  /NEXT_PUBLIC_SITE_URL=.*/,
                  () => "NEXT_PUBLIC_SITE_URL=" + p.website,
                ),
              }
            : f,
        )),
    ...Object.entries(sources).map(([path, content]) => ({
      path: root + "/" + path,
      content,
    })),
  ];
}

export function registryItem(
  id: string,
  files: Files,
  css: string,
  code: string,
  brand = "",
  scope?: string,
  title?: string,
) {
  let sources = gather(files, [code]);
  if (scope) {
    const base = "components/webcraft/" + scope + "/";
    const scoped = (src: string) =>
      rewrite(src, (s) => s.replace(/^@\//, "@/" + base));
    sources = Object.fromEntries(
      Object.entries(sources).map(([path, content]) => [
        path.replace(/^src\//, "src/" + base),
        /\.[jt]sx?$/.test(path) ? scoped(content) : content,
      ]),
    );
    code = scoped(code);
  }
  const deps = packages([...Object.values(sources), code]);
  const vars = (pattern: RegExp) =>
    Object.fromEntries(
      Array.from(
        (css.match(pattern)?.[1] || "").matchAll(/--([\w-]+):\s*([^;]+);/g),
        (m) => [m[1], m[2]],
      ),
    );
  const overrides = Object.fromEntries(
    Array.from(brand.matchAll(/--([\w-]+):([^;{}]+)[;}]/g), (m) => [
      m[1],
      m[2],
    ]),
  );
  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: scope ?? id,
    type: "registry:block",
    title: title ?? library[id].name,
    description: library[id].description,
    dependencies: [...new Set([...deps, "tw-animate-css"])],
    cssVars: {
      light: { ...vars(/\.light\s*\{([^}]+)\}/), ...overrides },
      dark: { ...vars(/\.dark\s*\{([^}]+)\}/), ...overrides },
      theme: vars(/@theme[^{]*\{([^}]+)\}/),
    },
    files: Object.entries({
      ...sources,
      ["src/components/webcraft/" +
      (scope ? scope + "/blocks/example" : id + "-example") +
      ".tsx"]: code,
    }).map(([path, content]) => ({
      path,
      type: "registry:file",
      target: path
        .replace(/^src\/components\//, "@components/")
        .replace(/^src\/lib\//, "@lib/"),
      content,
    })),
    meta: {
      imports: Object.keys(sources).map(alias),
      setup: library[id].setupSteps || [],
    },
  };
}
