# WebCraft Studio

Run `npm ci` and `npm run dev` in the extracted project. Open [Studio](http://127.0.0.1:3000/studio). Use the same host, port and browser each time. The browser stores your workspace locally. Localhost and 127.0.0.1 have separate storage.

## Find tools in Studio

- **Edit canvas** in full page view enables element handles and section menus. Click an element, drag the purple right edge for percentage width or bottom edge for pixel height, or drag the corner for both. A focused handle also responds to arrows and Shift increases the step. Reset element clears the overrides. Right-click a section for layer actions.
- **Zoom** offers Fit and 25–200%. Use the hand to pan a zoomed preview. Turn it off to resume selection. The ruler opens **Responsive preview settings**. Choose 280–3840 px for preview width. The project's 320–1600 px breakpoint affects Studio layer visibility and mobile spacing. Individual component media queries keep their own thresholds.
- **Code** opens a live split editor. On desktop, use the split button to dock below or beside the preview. Focus code hides the canvas until Restore split. Narrow screens stack the preview and code automatically. The preview and layout controls do not change your exported site.

- Use the two panel icons beside Undo and Redo to toggle Layers and Properties. On desktop, drag either divider or focus it and press ← or → to resize. Code and Design have independent widths. At 920 px and below, panels move below the preview.
- The moon switches the editor theme without changing client branding. Use the expand icon in the canvas toolbar for fullscreen preview. Exit with the same button or Escape. The preview fills the tab if browser fullscreen is unavailable.
- Select a layer to reopen Properties. Expand Content, Layout or Responsive layout & motion. The bottom bar shows save status, preview width and zoom.

- **Add block** opens the library. Use the category menu for site templates, patterns and saved collections. For grouped blocks, choose the variant before adding or favoriting it.
- **Commands** (Ctrl+K or Cmd+K) groups client, project and development tools. Type to filter, use ↑ or ↓ and press Enter. With the search empty, press 1–6 to open the matching tool directly. Escape closes the palette.
- **Projects → History** saves a snapshot or restores a copy. **Add block → Saved collections** saves a whole page. **Save variant** in the inspector saves only the selected block.
- Expand **Copy, download or install** in the inspector for block delivery. Use **Export** in the toolbar for project delivery.

## Start from a Studio edition

Open Projects and use the Starting point dropdown to select Stillwater (lake retreat), Overprint (creative practice) or Relay (software). Enter a client name and choose Create project. Each starter includes four independent layers with original vector artwork. Change contact information and the introductory paragraph under Brand → Business details. The footer only displays the email, phone and address you provide. Use Edit canvas for individual text and appearance overrides, or Code to change the section markup.

## Reuse a design system

In Brand → Design system, set the palette, heading and body fonts, type scale, spacing, corners, button shape, shadows, art direction and light or dark canvas. Changes apply immediately to the current project. A kit is a snapshot of these choices. Enter a kit name and choose Save kit. To update it later, save under the same name and confirm replacement.

Switch projects and choose Apply next to the saved kit. This copies design settings without changing client information or layers. Undo reverses the application. Changing or deleting the saved kit has no effect on previously styled projects. Kits travel with workspace backups. Project ZIPs contain the applied styles only.

Fonts use the visitor's installed typefaces. Custom sections can define their own styles. Check the final page at narrow and wide sizes before delivery.

## Work on a client site

1. Choose Projects and create a project from an industry kit. Set the client details, design and integration settings. Keep secrets out of browser code.
2. Add blocks and patterns. Choose **Edit canvas** in the full page view. Drag from the sidebar library or a section handle and drop at the blue line. Use + to insert before or after a section. Locked layers cannot be reordered or crossed when moving a section. Click an element to style it or double-click plain text to edit. Enter or clicking away saves, Escape cancels. Text overrides follow the element's position in the assembled page. Check them again after restructuring code or changing dynamic content.
3. Import trusted TSX with a default export and no required props. The live preview supports the bundled libraries. Test extra dependencies in the exported app. Keep siteConfig references when editing code so client details stay connected.
4. Use Project health and test each viewport. The checks flag common issues and known old client values. Inspect the final content manually, including embedded strings, links and images.
5. Copy JSX for a snippet or use a component ZIP for dependencies and the assembled layout. Raw source and registry installs omit runtime visual overrides. Review global CSS and install the listed packages in the destination project.
6. Back up the workspace to a private folder. A synced folder works for manual cloud copies. Backups include client history and code but exclude review credentials. Restore replaces the current workspace.

## Install a component ZIP into an existing site

Extract the ZIP. Use the folder containing the scoped manifest as the bundle. Run these commands from WebCraft with your own paths.

```sh
node scripts/connect.mjs --target "../client" --bundle "../extracted/webcraft-12345678" --diff
node scripts/connect.mjs --target "../client" --bundle "../extracted/webcraft-12345678" --apply --branch feature/new-hero
```

The target needs a clean Git root, Next.js, Tailwind and a TypeScript alias to src/*. Review the diff before applying. Apply creates a branch and leaves changes uncommitted. Resolve conflicts using a new namespace with --rename. Follow the bundle instructions for CSS, routing and dependencies. Build the client app before committing.

## Review and feedback

An offline preview is a shareable HTML file containing code. It has no expiry or access controls. Network assets still need a connection. A review link shows a frozen snapshot. Share the passcode separately. A reviewer can pin a comment or approve the design. Refresh feedback in Studio.

For remote reviews, use a private HTTPS deployment with persistent writable storage. Set `STUDIO_REVIEW_KEY` and enter it in Studio to create or revoke links. Share only the link and its individual passcode with reviewers. Protect `.webcraft-reviews` as private data. Previews and comments remain readable on disk. New reviews store passcode hashes on the server. Older files can contain plaintext passcodes, and the local workspace retains passcodes. Revoke links before deleting a workspace. Backups do not revoke links.

Expired links are blocked and cleaned up on access. Run `npm run reviews:cleanup` from the project directory to list expired files. Check the list before running `npm run reviews:cleanup -- --apply` to delete expired snapshots and feedback. Add `--watch` to keep the cleanup process running hourly.

## Optional AI edits

Configure `STUDIO_CHAT_URL`, `STUDIO_CHAT_MODEL` and optionally the server-only provider credential `STUDIO_CHAT_KEY` in .env.local for a compatible chat completions endpoint. Production also requires `STUDIO_ENABLE_CHAT=true` and a separate `STUDIO_CHAT_ACCESS_KEY`. Restart the server and enter the access key under Code → AI suggestion. A reference screenshot requires an image-capable model. Sending a request shares the current file, design context, instruction and any selected image. Review the proposed TSX before applying.

## Hosting limits

Keep site access private. These checks cover review and suggestion requests only. Localhost development permits an unset operator key. Behind a reverse proxy, preserve the public Host and set `STUDIO_ORIGIN` to the exact public origin without a trailing slash. AI requests are limited to 10 per minute and 60 per hour. Rate limits are shared per server process and reset on restart. Set a provider spending limit separately.

## Verification

Run `npm test`, `npm run lint` and `npm run build`. Tests use temporary review files, a mock AI provider and a disposable Git repository.

## Build and export a multipage site

1. Open **Page Templates** and choose **Add to Studio**, or select **Pages** above the Studio layers. Check the project name, select a design, and name the page. The proposed URL appears before you add it.
2. Use the page selector above the layers to switch pages. Edit the intro, content and action separately. Set the project email before publishing to replace the sample address.
3. Choose **Export** and select the complete website, current page or selected pages. The ZIP opens at Home when included. Otherwise the first selected page alphabetically becomes the root. **Current page components** is a separate bundle for manual integration.
4. For an existing connected project, **Sync changes** includes the full site. Review the route files and navigation before applying. Removing a previously synced page requires explicit confirmation to remove its route file. Unused blocks remain on disk.
5. Run the exported project and test the page links. The Studio canvas blocks outbound navigation, so use the page selector there. Minimal and pill navbars receive generated links. Other layouts get a separate page menu.

## Update Studio from a connected folder

Select the matching extracted Next.js project. Studio checks file sizes and modification times on focus and every five seconds while visible. It monitors top-level files, `src` and `public`, skipping hidden entries and `node_modules`. A change turns **Sync changes** into **Review changes**. Use **Review again** if you save more files with the dialog open.

Studio follows relative and `@/` imports of local TS, TSX, JS and JSX modules under `src`. A navbar can import a sidebar block that you removed from the page layout. Review the source and choose **Update Studio from folder** before adding sections. Check conflicts before replacing local files.

For custom styles, npm packages or unsupported layouts, run `npm run dev -- --port 3001` in the exported project before connecting. Studio automatically switches to **Local preview** when connected. Close the sync dialog to see it. This displays whichever app is running at localhost on port 3001. Select a visible layer in Studio and choose **Add to local → Add to local page** to append just that block before the single closing main tag of the active route. Review the proposed files first. This keeps the existing page code and shared styles. Use **Sync changes → Undo last sync** to reverse the most recent addition. Full sync remains available for other edits. **Back to canvas** returns to editable layers.

Studio applies compatible text and settings edits when the generated files match exactly and there are no conflicts. Use Update Studio from folder to accept reviewed changes such as local TSX, route layouts, or differences in files edited on both sides. Imported code runs in the preview. Use Compare folder version to inspect older files even if the latest edits are in Studio. These imports leave the folder untouched and Studio Undo reverses the import.

Only WebCraft layouts and supported fields can be reconstructed. Check the skipped files list for missing files, unsupported page structures, and custom styles. Back up your workspace before clearing browser data.

## Professional client workflow

Open **Projects → Client workflow** or press **Ctrl+K / Cmd+K** and select **Client workflow & localization** or **AI design skills**:

- **Client-editable content**: Choose **Download client form** to export an offline `review-copy.html` file with unlocked copy fields from the active page (private notes, links and custom code stay excluded). Load the returned JSON file to inspect word-level diffs before applying.
- **Staging and branching**: Choose **Create staging draft** to work on an isolated copy without altering the live project. Studio tracks whether the original project has newer edits; choose **Apply draft to original** to merge pages, styles and overrides with a history snapshot, or **Discard draft** to return.
- **AI design skills**: Open **AI design skills** to apply coordinated art directions (`Minimal`, `Luxury`, `Cinematic`, `Glass`, `Bold`, `Editorial`, `SaaS`, `Corporate`), insert missing recommended sections, or copy a project-aware skill prompt.
- **Localization**: Create translated routes (such as `/hi` or `/ar`) from the active page with quick locale presets. Localized pages display their language badge in **Pages** and export with `lang` (and `dir="rtl"` for right-to-left languages).
