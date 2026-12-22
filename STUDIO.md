# WebCraft Studio

Run `npm ci` and `npm run dev` in the extracted project. Open [Studio](http://127.0.0.1:3000/studio). Use the same host, port and browser each time. The browser stores your workspace locally. Localhost and 127.0.0.1 have separate storage.

## Work on a client site

1. Choose Projects and create a project from an industry kit. Set the client details, design and integration settings. Keep secrets out of browser code.
2. Add blocks and patterns. Lock layers you want to protect. Choose Select element and click the preview to edit text or appearance. Changes follow the element's position in the assembled page. Check them again after restructuring code or changing dynamic content.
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

Local links work on the same computer. For remote reviews, use a private HTTPS deployment with persistent writable storage, access controls and a server-only STUDIO_REVIEW_KEY. Protect .webcraft-reviews as private data. The server stores previews, passcodes and comments there in plain text. Expiry blocks access and removes files on the next request. Revoke links before deleting a workspace. Backups do not revoke links.

## Optional AI edits

Configure STUDIO_CHAT_URL, STUDIO_CHAT_MODEL and optionally STUDIO_CHAT_KEY in .env.local for a compatible chat completions endpoint. Restart the server. Production requires STUDIO_ENABLE_CHAT=true and your own access controls. A reference screenshot requires an image-capable model. Sending a request shares the current file, design context, instruction and any selected image. Review the proposed TSX before applying.

## Verification

Run `npm test`, `npm run lint` and `npm run build`. Tests use temporary review files, a mock AI provider and a disposable Git repository.
