"use client";
import { useRef, useState } from "react";
import { get, set, del } from "idb-keyval";
import { FolderSync, X } from "lucide-react";
import { archive, type Files } from "./generate";
import type { Project } from "./model";
import { incomingChanges, type Incoming } from "./folder-import";
import {
  applyChanges,
  planSync,
  reverse,
  verifyFolder,
  type Change,
  type Plan,
} from "./folder-sync";

type Directory = FileSystemDirectoryHandle & {
  requestPermission(options: { mode: "readwrite" }): Promise<PermissionState>;
};
type Picker = Window & {
  showDirectoryPicker?: (options: { mode: "readwrite" }) => Promise<Directory>;
};
type Backup = {
  changes: Change[];
  folder: FileSystemDirectoryHandle;
  time: string;
};
export function FolderSyncButton({
  p,
  files,
  css,
  draft,
  importProject,
}: {
  p: Project;
  files: Files;
  css: string;
  draft: boolean;
  importProject: (patch: Partial<Project>) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [folder, connect] = useState<Directory>();
  const [plan, preview] = useState<Plan>();
  const [incoming, setIncoming] = useState<Incoming>();
  const [approved, approve] = useState<string[]>([]);
  const [message, say] = useState("");
  const [error, fail] = useState("");
  const [busy, working] = useState(false);
  const [backup, remember] = useState<Backup>();
  const [restore, confirmRestore] = useState(false);
  const key = "webcraft:folder-backup:" + p.uid;
  async function run(action: () => Promise<void>) {
    working(true);
    fail("");
    say("");
    try {
      await action();
    } catch (e) {
      if (e instanceof DOMException && e.name === "AbortError")
        dialog.current?.close();
      else fail(e instanceof Error ? e.message : String(e));
    } finally {
      working(false);
    }
  }
  async function review(compareAll = false) {
    preview(undefined);
    setIncoming(undefined);
    approve([]);
    confirmRestore(false);
    const pick = (window as Picker).showDirectoryPicker;
    if (!pick)
      throw Error(
        "Folder access is unavailable here. Open Studio in desktop Chrome or Edge on localhost or HTTPS, or use Export for a ZIP.",
      );
    const dir = folder ?? (await pick.call(window, { mode: "readwrite" }));
    if (
      folder &&
      (await dir.requestPermission({ mode: "readwrite" })) !== "granted"
    )
      throw Error("Allow folder access to sync, or use Export.");
    await verifyFolder(dir, p.uid);
    connect(dir);
    const saved = await get<Backup>(key);
    remember(
      saved && (await dir.isSameEntry(saved.folder)) ? saved : undefined,
    );
    if (draft) throw Error("Add or discard the draft block before syncing.");
    const local = await incomingChanges(dir, p, files, css, compareAll);
    if (local.automatic) {
      loadChanges(local);
      return;
    }
    setIncoming(local);
    if (compareAll) {
      if (!local.edits.length)
        say("No additional supported folder changes to import.");
      return;
    }
    if (
      !p.blocks.some((b) => !b.hidden) &&
      !p.otherPages?.some((x) => x.blocks.some((b) => !b.hidden))
    )
      throw Error("Add a visible section before syncing.");
    const result = await planSync(dir, p.uid, archive(p, files, css));
    preview(result);
    if (!result.changes.length && !local.edits.length)
      say("No Studio changes to sync.");
  }
  function loadChanges(local: Incoming) {
    importProject(local.patch);
    preview(undefined);
    setIncoming({ ...local, edits: [] });
    say(
      "Updated Studio from " +
        local.edits.length +
        " local file(s). The folder is unchanged. Use Studio Undo to revert.",
    );
  }
  async function pull() {
    if (!folder || !incoming) return;
    const fresh = await incomingChanges(
      folder,
      p,
      files,
      css,
      incoming.compareAll,
    );
    if (JSON.stringify(fresh) !== JSON.stringify(incoming))
      throw Error("The folder or project changed. Review again.");
    loadChanges(fresh);
  }
  async function sync() {
    if (!folder || !plan) return;
    const current = await planSync(folder, p.uid, archive(p, files, css));
    if (JSON.stringify(current) !== JSON.stringify(plan)) {
      preview(undefined);
      throw Error("Files changed since preview. Review again before syncing.");
    }
    const saved = {
      changes: plan.changes,
      folder,
      time: new Date().toLocaleString(),
    };
    await set(key, saved);
    remember(saved);
    preview(undefined);
    await applyChanges(folder, plan.changes);
    setIncoming(undefined);
    say(
      "Synced to " +
        folder.name +
        "." +
        (plan.missing.length
          ? " Run npm install in that folder for " +
            plan.missing.join(", ") +
            "."
          : ""),
    );
  }
  async function undo() {
    if (!folder || !backup) return;
    await verifyFolder(folder, p.uid);
    await applyChanges(folder, reverse(backup.changes));
    setIncoming(undefined);
    confirmRestore(false);
    remember(undefined);
    preview(undefined);
    await del(key);
    say("Restored the local files. Your Studio design is unchanged.");
  }
  const blocked = plan?.changes.some(
    (c) => c.conflict && !approved.includes(c.path),
  );
  return (
    <>
      <button
        title={
          folder
            ? "Connected to " + folder.name
            : "Connect an exported Next.js project"
        }
        onClick={() => {
          dialog.current?.showModal();
          void run(review);
        }}
      >
        <FolderSync />
        {folder ? "Sync changes" : "Connect folder"}
      </button>
      <dialog
        ref={dialog}
        aria-label="Local project sync"
        onCancel={(e) => {
          if (busy) e.preventDefault();
        }}
      >
        <div className="wc-modal wc-sync">
          <button
            className="wc-close"
            disabled={busy}
            aria-label="Close"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <h2>
            {restore
              ? "Undo last sync?"
              : folder
                ? "Sync changes"
                : "Connect folder"}
          </h2>
          {folder && (
            <p>
              Connected to <strong>{folder.name}</strong> · {p.name}
            </p>
          )}
          {busy && <p role="status">Working with local files…</p>}
          {error && (
            <p role="alert" className="warn">
              {error}
            </p>
          )}
          {message && <p role="status">{message}</p>}
          {!restore && incoming && (
            <>
              {incoming.skipped.length > 0 && (
                <p className="warn">
                  Changes Studio cannot fully import ·{" "}
                  {incoming.skipped.join(", ")}
                </p>
              )}
              {incoming.edits.length > 0 && (
                <section>
                  <h3>Folder → Studio</h3>
                  <p>
                    Review local changes before replacing the corresponding
                    Studio content. You can undo the import.
                  </p>
                  {incoming.edits.some((e) => e.code) && (
                    <p className="warn">
                      Custom code will run in the preview. Import only code you
                      trust.
                    </p>
                  )}
                  {incoming.edits.map((e) => (
                    <details key={e.path} className="wc-sync-file">
                      <summary>
                        {e.conflict ? "Review · " : ""}
                        {e.path}
                      </summary>
                      Local<pre>{e.local}</pre> Studio
                      <pre>{e.studio || "New file"}</pre>
                    </details>
                  ))}
                  <button
                    className="solid"
                    disabled={busy}
                    onClick={() => run(pull)}
                  >
                    Update Studio from folder
                  </button>
                </section>
              )}
            </>
          )}
          {!restore && plan && (
            <>
              {plan.changes.length > 0 && <h3>Studio → Folder</h3>}
              {plan.preserved.length > 0 && (
                <p>Keeping local edits in {plan.preserved.join(", ")}</p>
              )}
              {plan.missing.length > 0 && (
                <p>
                  Adding dependencies to package.json. Run npm install after
                  syncing.
                </p>
              )}
              {plan.changes.length > 0 && (
                <>
                  <p>
                    Review {plan.changes.length} file changes. Studio saves the
                    latest backup in this browser. Removed sections leave their
                    source files on disk.
                  </p>
                  {plan.changes.map((c) => (
                    <div className="wc-sync-file" key={c.path}>
                      <strong>
                        {c.after === null
                          ? "Remove route"
                          : c.conflict
                            ? "Conflict"
                            : c.before === null
                              ? "Add"
                              : "Update"}
                      </strong>{" "}
                      {c.path}
                      {c.conflict && (
                        <>
                          <details>
                            <summary>Compare versions</summary>Local
                            <pre>{c.before ?? "Missing"}</pre>Studio
                            <pre>{c.after}</pre>
                          </details>
                          <label>
                            <input
                              type="checkbox"
                              disabled={busy}
                              checked={approved.includes(c.path)}
                              onChange={(e) =>
                                approve(
                                  e.target.checked
                                    ? [...approved, c.path]
                                    : approved.filter((x) => x !== c.path),
                                )
                              }
                            />{" "}
                            {c.after === null
                              ? "Remove this route file from the local project"
                              : "Replace this local file with Studio’s version"}
                          </label>
                        </>
                      )}
                    </div>
                  ))}
                </>
              )}
            </>
          )}
          {restore && backup && (
            <p>
              Restore files from {backup.time} and remove files created by that
              sync. Later local edits will block the restore.
            </p>
          )}
          <div className="wc-row">
            {restore ? (
              <>
                <button
                  className="solid"
                  disabled={busy}
                  onClick={() => run(undo)}
                >
                  Restore files
                </button>
                <button disabled={busy} onClick={() => confirmRestore(false)}>
                  Cancel
                </button>
              </>
            ) : (
              <>
                {!!plan?.changes.length && (
                  <button
                    className="solid"
                    disabled={busy || blocked}
                    onClick={() => run(sync)}
                  >
                    Sync changes
                  </button>
                )}
                {folder &&
                !draft &&
                !incoming?.compareAll &&
                (!plan || plan.changes.length > 0) ? (
                  <button
                    disabled={busy}
                    onClick={() => run(() => review(true))}
                  >
                    Compare folder version
                  </button>
                ) : null}
                {folder && (
                  <button disabled={busy} onClick={() => run(review)}>
                    Review again
                  </button>
                )}
                {backup && (
                  <button disabled={busy} onClick={() => confirmRestore(true)}>
                    Undo last sync
                  </button>
                )}
                {folder && (
                  <button
                    disabled={busy}
                    onClick={() => {
                      connect(undefined);
                      remember(undefined);
                      preview(undefined);
                      dialog.current?.close();
                    }}
                  >
                    Disconnect
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
