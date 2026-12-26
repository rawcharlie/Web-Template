# WebCraft Studio development phases

Work in order. Each phase should pass the automated checks and its browser checklist before release. Record the browser, viewport and any unexpected behavior. Use disposable projects and the same browser profile and origin throughout.

## Local verification

From webcraft-ui, run `npm ci` if dependencies are missing. Run `npm test`, `npm run lint` and `npm run build` with the dev server stopped. Then run `npm run dev` and open [Studio](http://localhost:3000/studio). Use a fresh browser profile for destructive restore tests.

## 1. Workspace reliability — implemented, partial browser verification

Verified in the production build that a navbar brand edit showed Saved on device and survived reload. Concurrent writes and delayed reviews have unit coverage. Browser failure scenarios remain open.

Writes compare revisions inside an IndexedDB transaction. A losing tab keeps its draft in memory. Review responses merge into the original project. Conflicting drafts require manual reconciliation.

1. Rename a project several times, wait for “Saved on device”, reload and check the last name. Undo and redo a new edit.
2. Open two Studio tabs. Edit in A and confirm idle B receives it. For a deterministic conflict, pause JavaScript in B using the browser debugger, edit in A and immediately resume B with a pending local edit, or use the stale-write unit test for deterministic coverage. A conflict must leave the winning save intact.
3. In the conflicting tab use Projects → Back up workspace **before** reloading. Confirm the JSON includes the local draft and excludes review passcodes. Reload the saved version. Restore the draft only in an isolated test profile since restore replaces the whole workspace.
4. In a browser test simulate a failed IndexedDB write. Check that Retry save appears, restore storage access, retry and reload. Confirm the edit persisted.
5. In development create a review, leave feedback and throttle the network. Refresh feedback, close the dialog and edit or switch projects before the response. Check selection and edits survive, feedback appears once on the original project and completed notes stay completed. Revoke the test link.

## 2. Editor navigation and canvas — implemented

### Steps 2.6 through 2.10 verification

| Step | How to verify | Expected result |
| --- | --- | --- |
| 2.6 Resize | In full page view choose Edit canvas and click a heading. Drag the right, bottom and corner handles. Undo, redo and reload. | The inspector reflects width in percent and height in pixels. One drag is one undo step. |
| 2.7 Context menu | Right-click a section, lock it, then right-click again. Unlock and try Duplicate. | Locked sections disable destructive actions. Duplicates appear directly after the original. |
| 2.8 Zoom and pan | Set a wide preview and 150% zoom. Toggle the hand and drag diagonally. Turn it off and choose Fit. | The page pans in both directions. Fit scales the preview down to the available width. |
| 2.9 Responsive settings | Set the project breakpoint to 840. Preview a desktop-only block at 839 and 840 px. Reload and inspect the exported stylesheet. | The layer appears at 840 px. The project retains the cutoff. |
| 2.10 Code workspace | Choose Code. Switch between side-by-side, stacked and focused views. Edit a test string, restore the split and check the preview. | The same file remains open throughout. On small screens the split stacks automatically. |

### Steps 2.4 and 2.5 verification

1. Use a test project with several sections. In full page view choose Edit canvas. Drag a handle above and below another section. Hold near the viewport edge to scroll. Confirm the Layers list follows the preview.
2. Drag a library block onto a blue line. Use + to insert between blocks. Undo, redo and check the order after reloading. Lock a layer and check its editing actions are unavailable.
3. Double-click a plain heading, edit and press Escape. Repeat and press Enter. Check the saved heading after a reload and in the exported app. Confirm canvas controls stay out of the export.

### Step 2.3 verification

1. At desktop width drag both panel dividers and use the arrow keys on a focused divider. Hide each panel, then both. Check the preview fills the freed space.
2. Select a layer while Properties is collapsed. Confirm it opens on that layer. Edit Content, switch to Code and return to Design. Check the content and panel widths.
3. Toggle the editor theme. Confirm the preview retains its own colors. Switch between Fill, Tablet and Mobile, enter fullscreen, then exit.
4. At 390 px and 768 px check that the panels follow the preview and the page fits horizontally. A preview wider than its frame should scroll inside that frame.
5. Confirm the footer reports save state. Reload the test project and verify its edits. Open Export and check the available delivery options.

- Open Commands with Ctrl+K or Cmd+K. Search “client”, press ↓ then Enter and verify Client review opens. Check Escape, empty results and normal typing in code fields. With no search text, try shortcuts 1–6. Brand, Projects, Export and Add block remain on the editor itself.

## 3. Brand system and templates — implemented

1. Create a project from each Studio edition in Projects. Check the four layers, in-page links and artwork at 390 and 1440 px.
2. In Brand → Design system, adjust type, spacing, corners, buttons and shadows. Save a named kit and reload. Confirm it is available in another project.
3. Apply the kit to a second and third project. Verify that the name, contact details, logo, content and local element edits are unchanged. Undo once and verify the previous style returns.
4. Update and delete a test kit. Previously styled projects should remain unchanged. Back up and restore a disposable workspace to confirm kits travel with it.
5. Export the project and inspect the generated CSS for the selected colors, typography, button radius and spacing. Run the tests for exported TSX and preset foreground contrast.

## 4. Hosted service safeguards

Implemented operator keys, origin checks, request size limits, per-process quotas and expired review cleanup. See [Studio hosting instructions](STUDIO.md#hosting-limits).

1. Run `node --test tests/review.test.mjs` to verify denied and authorized requests, oversized bodies, quota exhaustion, expired links and cleanup with temporary files and a mock provider.
2. Run `npm test`, `npm run lint` and `npm run build`. Each should exit successfully.
3. Run `npm run reviews:cleanup` to preview expired reviews without deleting files.

## 5. AI design workflow

Add section variations and previewable changes. With a mock provider, compare two results, reject one, apply the other and undo. Confirm malformed responses and timeouts leave the original intact.

## 6. Delivery and handover

Add approval history, a handover checklist and deployment previews. Export a sample project, install dependencies in a clean directory, build it and verify pages and forms against test services. Check the archive excludes private notes and credentials. Verify rollback on a staging deployment.

## 7. Cloud and collaboration

Add optional accounts, version history and team roles. Test two accounts and two devices. Verify offline edits, conflict resolution, permission revocation, project isolation and restoration of an earlier version. Keep local export available.

## Phase 4 — Professional client workflow — implemented

1. **Client-editable content**: In **Projects → Client workflow** (or **Commands → Client workflow & localization**), download the offline `review-copy.html` form containing unlocked copy fields (excluding custom code, links and private notes), upload the returned `copy-changes.json`, review inline diffs and apply.
2. **Staging and branching**: Create an independent staging draft (`stageProject`), check live sync/conflict status (`branchStatus`), discard safely (`discardStage`) or promote changes back to the original project (`promote`) while saving an automatic snapshot.
3. **AI design skills**: Open **Commands → AI design skills** (or **Brand → Design styles** and **Block library**) to preview and apply coordinated direction presets, insert missing recommended sections (`suggestions`), copy project-aware skill prompts (`designSkillPrompt`) or jump to `/ai-kit`.
4. **Localization**: Clone any page into a localized route (`localizePage`) using quick locale presets or BCP-47 codes, switch between localized routes in **Pages** or **Client workflow**, and export pages with `lang="..."` (plus automatic `dir="rtl"` for RTL locales like `ar`, `he`, `ur`, `fa`).
