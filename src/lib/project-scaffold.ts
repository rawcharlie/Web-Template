import type { ZipFileEntry } from "@/lib/zip";

function toPackageName(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "") || "webcraft-project"
  );
}

/**
 * Generates Next.js + Tailwind v4 + Motion dependency manifests and config
 * files so every downloaded starter/template ZIP is immediately runnable with
 * `npm install && npm run dev`.
 */
export function buildNextProjectScaffold(
  folderPrefix: string,
  projectName: string,
  extraDependencies: string[] = []
): ZipFileEntry[] {
  const dependencies: Record<string, string> = {
    clsx: "^2.1.1",
    "lucide-react": "^1.94.0",
    motion: "^15.0.3",
    next: "16.5.3",
    react: "19.3.1",
    "react-dom": "19.3.1",
    "tailwind-merge": "^3.7.3",
  };

  for (const dep of extraDependencies) {
    if (!(dep in dependencies) && dep !== "tw-animate-css") {
      dependencies[dep] = "latest";
    }
  }

  const sortedDeps = Object.fromEntries(
    Object.entries(dependencies).sort(([a], [b]) => a.localeCompare(b))
  );

  const packageJson = JSON.stringify(
    {
      name: toPackageName(projectName),
      version: "0.1.0",
      private: true,
      scripts: {
        dev: "next dev",
        build: "next build",
        start: "next start",
        lint: "eslint",
      },
      dependencies: sortedDeps,
      devDependencies: {
        "@tailwindcss/turbopack": "4.3.3",
        "@types/node": "^20",
        "@types/react": "^19",
        "@types/react-dom": "^19",
        eslint: "^10",
        "eslint-config-next": "16.5.3",
        tailwindcss: "4.3.3",
        "tw-animate-css": "^1.5.0",
        typescript: "^5",
      },
    },
    null,
    2
  );

  const tsconfigJson = JSON.stringify(
    {
      compilerOptions: {
        target: "ES2017",
        lib: ["dom", "dom.iterable", "esnext"],
        allowJs: true,
        skipLibCheck: true,
        strict: true,
        noEmit: true,
        esModuleInterop: true,
        module: "esnext",
        moduleResolution: "bundler",
        resolveJsonModule: true,
        isolatedModules: true,
        jsx: "react-jsx",
        incremental: true,
        plugins: [{ name: "next" }],
        paths: { "@/*": ["./src/*"] },
      },
      include: [
        "next-env.d.ts",
        "**/*.ts",
        "**/*.tsx",
        ".next/types/**/*.ts",
        ".next/dev/types/**/*.ts",
        "**/*.mts",
      ],
      exclude: ["node_modules"],
    },
    null,
    2
  );

  const nextConfigTs = `import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
`;

  const eslintConfigMjs = `import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
`;

  const gitignore = `node_modules
.next
out
build
next-env.d.ts
.env*.local
*.tsbuildinfo
`;

  const envExample = `# Public site URL used by sitemap.ts and robots.ts
NEXT_PUBLIC_SITE_URL=https://example.com

# Optional: Email provider key for src/app/api/contact/route.ts
# RESEND_API_KEY=
# CONTACT_TO_EMAIL=hello@example.com
`;

  const sitemapTs = `import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
`;

  const robotsTs = `import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: \`\${SITE_URL}/sitemap.xml\`,
  };
}
`;

  const contactRouteTs = `import { NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
}

const EMAIL_PATTERN = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !EMAIL_PATTERN.test(email) || message.length < 10) {
    return NextResponse.json(
      {
        error:
          "Please provide a valid name, email address, and message (at least 10 characters).",
      },
      { status: 400 }
    );
  }

  // TODO: Connect your preferred email provider (e.g., Resend, Nodemailer, SMTP).
  // Use process.env.RESEND_API_KEY and process.env.CONTACT_TO_EMAIL here.
  return NextResponse.json(
    {
      ok: true,
      message: "Inquiry received by API starter (connect an email provider to deliver).",
    },
    { status: 200 }
  );
}
`;

  return [
    { path: `${folderPrefix}/package.json`, content: `${packageJson}\n` },
    { path: `${folderPrefix}/tsconfig.json`, content: `${tsconfigJson}\n` },
    { path: `${folderPrefix}/next.config.ts`, content: nextConfigTs },
    { path: `${folderPrefix}/eslint.config.mjs`, content: eslintConfigMjs },
    { path: `${folderPrefix}/.gitignore`, content: gitignore },
    { path: `${folderPrefix}/.env.example`, content: envExample },
    { path: `${folderPrefix}/src/app/sitemap.ts`, content: sitemapTs },
    { path: `${folderPrefix}/src/app/robots.ts`, content: robotsTs },
    { path: `${folderPrefix}/src/app/api/contact/route.ts`, content: contactRouteTs },
  ];
}
