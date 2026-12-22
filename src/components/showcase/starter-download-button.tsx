"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Download } from "lucide-react";
import { buildNextProjectScaffold } from "@/lib/project-scaffold";
import { createZipBlob, type ZipFileEntry } from "@/lib/zip";
import { cn } from "@/lib/utils";

interface StarterDownloadButtonProps {
  globalsCss: string;
  utilsTs: string;
  className?: string;
}

const STARTER_LAYOUT = `import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Client Project",
    template: "%s | Client Project",
  },
  description: "Replace with your client website description.",
};

const themeInitScript = \`
(function () {
  try {
    var stored = window.localStorage.getItem("theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var isDark = stored === "dark" || (stored !== "light" && prefersDark);
    document.documentElement.classList.toggle("dark", isDark);
  } catch (e) {}
})();
\`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={\`\${geistSans.variable} \${geistMono.variable} h-full antialiased\`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
`;

const STARTER_PAGE = `export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-4xl font-semibold tracking-tight">
        Project Ready
      </h1>
      <p className="max-w-lg text-base text-muted-foreground">
        Copy components, navigation, sections, or templates from WebCraft UI
        into their matching folders under src/ and replace this page.
      </p>
    </main>
  );
}
`;

const STARTER_SITE_CONFIG = `export const siteConfig = {
  name: "Client Brand Name",
  description: "Short tagline used in metadata, navbar, and footer.",
  email: "hello@example.com",
  phone: "+1 (555) 000-0000",
  address: "123 Main Street, City",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
} as const;
`;

const STARTER_TYPES = `export interface NavLink {
  label: string;
  href: string;
  active?: boolean;
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}
`;

const STARTER_README = `# Client Project Starter Structure (WebCraft UI)

This archive is a complete, runnable Next.js App Router starter with all
WebCraft UI dependencies pre-configured in \`package.json\`.

## Quick Start

1. Install dependencies:
   npm install

2. Start the dev server:
   npm run dev

3. Open WebCraft UI, switch to any item's Code tab, click Copy source, and paste
   it into the matching folder under \`src/\`.

4. Customize client brand colors in \`src/app/globals.css\` and branding details
   in \`src/config/site.ts\`.

5. Search \`src/\` for \`TODO (Step\` comments whenever you paste forms or API routes
   so every submit handler is connected to \`src/app/api/contact/route.ts\`, a database,
   or your Spring Boot backend before launch.

6. Verify before deploying:
   npx tsc --noEmit
   npm run lint
   npm run build
`;

function buildStarterFiles(globalsCss: string, utilsTs: string): ZipFileEntry[] {
  const prefix = "webcraft-starter";
  return [
    ...buildNextProjectScaffold(prefix, "webcraft-starter"),
    { path: `${prefix}/README.md`, content: STARTER_README },
    { path: `${prefix}/src/app/globals.css`, content: globalsCss },
    { path: `${prefix}/src/app/layout.tsx`, content: STARTER_LAYOUT },
    { path: `${prefix}/src/app/page.tsx`, content: STARTER_PAGE },
    { path: `${prefix}/src/lib/utils.ts`, content: utilsTs },
    { path: `${prefix}/src/types/index.ts`, content: STARTER_TYPES },
    { path: `${prefix}/src/config/site.ts`, content: STARTER_SITE_CONFIG },
    {
      path: `${prefix}/src/hooks/README.md`,
      content: "Place custom React hooks here (e.g., useMediaQuery.ts, useDebounce.ts).\n",
    },
    {
      path: `${prefix}/src/components/ui/README.md`,
      content:
        "Paste copied UI primitives here (button.tsx, card.tsx, badge.tsx, dialog.tsx, fade-in.tsx, etc.).\n",
    },
    {
      path: `${prefix}/src/components/forms/README.md`,
      content:
        "Paste copied form controls here (input.tsx, textarea.tsx, select.tsx, checkbox.tsx, radio-group.tsx, switch.tsx).\n",
    },
    {
      path: `${prefix}/src/components/feedback/README.md`,
      content: "Paste copied feedback components here (alert.tsx, toast.tsx).\n",
    },
    {
      path: `${prefix}/src/components/navigation/README.md`,
      content:
        "Paste copied navbars, sidebars, breadcrumbs, pagination, and footers here.\n",
    },
    {
      path: `${prefix}/src/sections/README.md`,
      content:
        "Paste copied website sections here (hero/, about/, services/, features/, pricing/, testimonials/, faq/, contact/).\n",
    },
    {
      path: `${prefix}/src/templates/README.md`,
      content: "Paste complete multi-section templates here.\n",
    },
    {
      path: `${prefix}/public/images/README.md`,
      content: "Place optimized, licensed client photography and brand assets here.\n",
    },
  ];
}

export function StarterDownloadButton({
  globalsCss,
  utilsTs,
  className,
}: StarterDownloadButtonProps) {
  const [downloaded, setDownloaded] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleDownload = () => {
    const files = buildStarterFiles(globalsCss, utilsTs);
    const blob = createZipBlob(files);
    const url = URL.createObjectURL(blob);

    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "webcraft-starter-structure.zip";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    setDownloaded(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      aria-live="polite"
      className={cn(
        "inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        downloaded
          ? "bg-success text-success-foreground"
          : "bg-primary text-primary-foreground hover:bg-primary-hover",
        className
      )}
    >
      {downloaded ? (
        <>
          <Check className="h-4 w-4" aria-hidden="true" />
          <span>Downloaded ZIP</span>
        </>
      ) : (
        <>
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Download Starter Structure (.zip)</span>
        </>
      )}
    </button>
  );
}
