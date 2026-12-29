# WebCraft UI

WebCraft UI is a React component library and a visual editor for building client websites. Browse live examples, copy the TSX for a single component, or assemble a multipage site in **Freelance Studio** and export a Next.js project you can maintain in your own editor.

Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, Motion and Lucide.

[Quick start](#quick-start) · [Build a portfolio](#build-a-portfolio) · [Client workflow](#client-workflow) · [Studio guide](STUDIO.md) · [Roadmap](ROADMAP.md)

## Quick start

Use Git, Node.js 20.9 or newer and npm. Run these commands from the directory where you want to clone the project.

```sh
git clone https://github.com/rawcharlie/Web-Template.git
cd Web-Template
npm ci
npm run dev
```

Open the [library](http://127.0.0.1:3000/) or go directly to [Studio](http://127.0.0.1:3000/studio). You can browse, edit and export locally without API keys. The first build may need internet access to fetch Geist fonts.

> **Where are my projects?** Studio saves projects, snapshots, favorites and collections in the browser’s IndexedDB. Use the same browser profile, host and port each time. `localhost` and `127.0.0.1` have separate storage. Use **Projects → Back up workspace** before clearing site data or changing devices. Keep backups private and restore only trusted files because they can contain executable TSX.

## Explore the library

The links below open your local development server on port 3000.

| Goal | Where to start |
| --- | --- |
| Find a reusable control | [Components](http://127.0.0.1:3000/components), [buttons](http://127.0.0.1:3000/buttons), [icons](http://127.0.0.1:3000/icons), [forms](http://127.0.0.1:3000/forms) and [navigation](http://127.0.0.1:3000/navigation) |
| Add motion or interaction | [Text animations](http://127.0.0.1:3000/text-animations), [backgrounds](http://127.0.0.1:3000/backgrounds), [effects](http://127.0.0.1:3000/effects) and [3D](http://127.0.0.1:3000/3d) |
| Assemble a site | [Website sections](http://127.0.0.1:3000/sections), [templates](http://127.0.0.1:3000/templates) and [Studio](http://127.0.0.1:3000/studio) |
| Keep projects consistent | [Design system](http://127.0.0.1:3000/design-system), [AI Kit](http://127.0.0.1:3000/ai-kit) and [documentation](http://127.0.0.1:3000/docs) |

For a single component, preview it at several widths and inspect its source. In Studio, expand **Copy, download or install** to copy code or download a block ZIP. Check imports, styles and dependencies when moving code into an existing app. Public registry items at `/r/<id>.json` contain the original library source. Export from Studio to keep your customizations.

## Build a portfolio

1. In **Projects**, create a blank project or choose a starter. Set your name, colors and contact details in **Brand**.
2. Use **Add block** to add navigation, a hero and a contact section. Drag layers to reorder them. Use **Code** for TSX edits and check the preview at desktop and mobile widths.
3. Save a snapshot under **Projects → History**, then choose **Export** and download the complete website ZIP.
4. Extract the ZIP. In a second terminal, open the extracted folder containing its `package.json` and run the following commands.

```sh
npm install
npm run build
npm run dev -- --port 3001
```

Open [the exported portfolio](http://127.0.0.1:3001/) and test the navigation, images and forms. Studio stays on port 3000. Test actual link navigation in the exported app because the editing canvas intercepts clicks.

### Add a Projects section after export

Keep the exported folder under version control. In a browser that supports folder access, connect Studio to the extracted project folder. Add the Projects block, choose **Sync changes**, inspect the file differences and apply the changes. Check the files in your editor and refresh the portfolio on port 3001.

For edits made in your code editor, open **Sync changes → Review again**. Use **Update Studio from folder** for changes that need manual review. While connected, Studio checks for changes every five seconds when visible and when you return to the tab. Connecting opens **Local preview** for the app running on port 3001. To keep a custom page layout, select a new block and use **Add to local** to append it inside the page’s single main element. Custom layouts may require manual integration. See the [folder sync guide](STUDIO.md#update-studio-from-a-connected-folder).

## Client workflow

Open **Projects → Client workflow** or press **Ctrl+K** on Windows and Linux or **Cmd+K** on macOS to search Studio commands.

| Task | How to verify it |
| --- | --- |
| Collect copy edits | Download `review-copy.html`, edit one unlocked field offline and return `copy-changes.json`. Import the JSON in Studio and check the highlighted differences before applying. |
| Try a design safely | Create a staging draft, change a section and check the original. Apply the draft to save a snapshot and update the original, or discard it. Applying a draft does not deploy a website. |
| Prepare another language | Copy a page to a locale such as `hi` or `ar`, translate the text manually and inspect the exported route. Check the language attribute and right-to-left layout where applicable. |
| Reuse a design direction | Open **AI design skills**, select a direction and inspect the suggested sections. Copy the project brief for your preferred coding assistant. |
| Request feedback | Share an offline preview or a passcode-protected review snapshot. In Studio, refresh feedback to see comments and approval. |

## Optional services

The Studio server and the exported client website have separate configuration. Keep credentials out of Git and browser-side code.

- **Reviews** require persistent writable storage for remote use. Configure `STUDIO_REVIEW_KEY` on a private HTTPS deployment. Share each review passcode separately. Offline HTML previews have no expiry or access controls.
- **Code suggestions** use `STUDIO_CHAT_URL`, `STUDIO_CHAT_MODEL` and optionally `STUDIO_CHAT_KEY` in WebCraft’s server-side `.env.local`. Production also requires `STUDIO_ENABLE_CHAT=true` and `STUDIO_CHAT_ACCESS_KEY`. Restart the server after changes. Sending a request shares the selected code, instructions, design context and any attached reference image with the provider.
- **Exported contact forms** use the exported app’s `.env.example`. Copy it to `.env.local` and configure `CONTACT_PROVIDER` for a webhook, Resend or Supabase. Test delivery and add spam protection before launch. Demo forms and external payment or booking links need separate verification.
- **Developer tools** can inspect the [MCP endpoint](http://127.0.0.1:3000/api/mcp) for component search, stack recommendations, metadata and design tokens.

Read the [Studio hosting limits](STUDIO.md#hosting-limits) before exposing the editor or review services outside your machine.

## Development

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm test` | Run the automated test suite |
| `npm run lint` | Check the source with ESLint |
| `npm run build` | Build the production app |
| `npm start` | Serve a completed production build |
| `npm run reviews:cleanup` | List expired review files without deleting them |

### Project structure

| Path | Responsibility |
| --- | --- |
| [src/app](src/app) | App Router pages, global styles and server endpoints |
| [src/components](src/components) | Reusable UI and the showcase interface |
| [src/sections](src/sections) and [src/templates](src/templates) | Website sections and complete designs |
| [src/registry](src/registry) | Catalog metadata and source loading |
| [src/studio](src/studio) | Editor, workspace storage, previews, sync and export generation |
| [tests](tests) | Automated checks for the library and Studio |

To add a component, place its TSX in the appropriate category, register its metadata in [src/registry/index.ts](src/registry/index.ts) and check the [source loader](src/registry/source-loader.ts). Verify the preview, copied source and exported imports. Run the tests, lint and production build before opening a pull request.

On Windows, if native build tools are blocked, use the included [Dev Container](.devcontainer/devcontainer.json) or run the project inside WSL2.

Icons come from [Lucide](https://lucide.dev/). The interface uses Geist and Geist Mono through Next.js. Check the rights to any demo images, fonts and client assets before publishing a site.
