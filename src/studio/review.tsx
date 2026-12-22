"use client";
import { useEffect, useRef, useState } from "react";
import { frame } from "./preview";
import { saveFile } from "./panels";
import type { Project } from "./model";
import { assertClean } from "./identity";
import type { Files } from "./generate";
import { CopyButton } from "@/components/showcase/copy-button";
import "@/app/studio/studio.css";

async function request(data: object, key = "") {
  const res = await fetch("/studio/reviews", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(key ? { Authorization: "Bearer " + key } : {}),
    },
    body: JSON.stringify(data),
  });
  const result = await res.json();
  if (res.status === 404 && "action" in data && data.action === "revoke")
    return {};
  if (!res.ok && res.status !== 410) throw Error(result.error);
  if (res.status === 410 && !("action" in data && data.action === "revoke"))
    throw Error(result.error);
  return result;
}
export function Review({
  p,
  patch,
  files,
}: {
  p: Project;
  patch: (x: Partial<Project>) => void;
  files: Files;
}) {
  const [days, setDays] = useState(7),
    [admin, setAdmin] = useState(""),
    [msg, report] = useState("");
  const review = p.review;
  const url = review ? location.origin + "/review/" + review.key : "";
  async function run(action: string) {
    try {
      report("Preparing…");
      if (action === "create" || action === "offline") {
        assertClean(p);
        const html = await frame(p, files);
        if (action === "offline") {
          const doc =
            '<!doctype html><title>Website preview</title><style>body{margin:0}iframe{border:0;width:100%;height:100vh}</style><iframe sandbox="allow-scripts" title="Preview" srcdoc="' +
            html.replaceAll("&", "&amp;").replaceAll('"', "&quot;") +
            '"></iframe>';
          saveFile("preview.html", new Blob([doc], { type: "text/html" }));
        } else {
          const result = await request({ action, html, days }, admin);
          patch({ review: result });
        }
      } else if (review) {
        const result = await request(
          { action, key: review.key, password: review.password },
          admin,
        );
        if (action === "revoke") patch({ review: undefined });
        else
          patch({
            feedback: [
              ...(p.feedback || []),
              ...result.notes.filter(
                (v: { uid: string }) =>
                  !p.feedback?.some((n) => n.uid === v.uid),
              ),
            ],
          });
      }
      report("Done");
    } catch (e) {
      report(String(e));
    }
  }
  return (
    <>
      <h2>Client review</h2>
      <p>
        Share a frozen preview. Localhost links only work on this computer.
        Remote reviews require an access-controlled deployment with persistent
        storage. Preview files include the rendered project code. Offline copies
        have no password or expiry.
      </p>
      <label>
        Server review key · hosted only
        <input
          type="password"
          autoComplete="off"
          value={admin}
          onChange={(e) => setAdmin(e.target.value)}
        />
      </label>
      {!review ? (
        <label>
          Expires in {days} days
          <input
            type="range"
            min="1"
            max="30"
            value={days}
            onChange={(e) => setDays(+e.target.value)}
          />
        </label>
      ) : (
        <>
          <p>Expires {new Date(review.expires).toLocaleString()}</p>
          <a href={url} target="_blank" rel="noreferrer">
            {url}
          </a>
          <div className="wc-row">
            <CopyButton value={url} label="Copy link" />
            <CopyButton value={review.password} label="Copy passcode" />
            <button onClick={() => run("notes")}>Refresh feedback</button>
          </div>
        </>
      )}
      <div className="wc-row">
        <button
          className="solid"
          onClick={() => run(review ? "revoke" : "create")}
        >
          {review ? "Revoke link" : "Create review link"}
        </button>
        <button onClick={() => run("offline")}>Download offline preview</button>
      </div>
      <p role="status">{msg}</p>
      {p.feedback?.map((n) => (
        <label key={n.uid}>
          <input
            type="checkbox"
            checked={n.done}
            onChange={() =>
              patch({
                feedback: p.feedback?.map((x) =>
                  x === n ? { ...x, done: !x.done } : x,
                ),
              })
            }
          />
          {new Date(n.date).toLocaleString()} · {n.note}
        </label>
      ))}
    </>
  );
}
export function ClientReview({ id }: { id: string }) {
  const [password, setPassword] = useState(""),
    [html, setHtml] = useState(""),
    [note, setNote] = useState(""),
    [msg, report] = useState(""),
    [width, resize] = useState(0),
    [target, select] = useState("");
  const canvas = useRef<HTMLIFrameElement>(null);
  const [pin, setPin] = useState(false);
  useEffect(() => {
    function receive(e: MessageEvent) {
      if (
        !pin ||
        !canvas.current ||
        e.source !== canvas.current.contentWindow ||
        e.data?.kind !== "picked"
      )
        return;
      const { uid, path, tag, text } = e.data;
      if ([uid, path, tag, text].every((x) => typeof x === "string")) {
        select(
          [tag, text.slice(0, 64), uid + " / " + path]
            .join(" · ")
            .slice(0, 180),
        );
        setPin(false);
      }
    }
    window.addEventListener("message", receive);
    canvas.current?.contentWindow?.postMessage(
      { kind: "inspect", active: pin },
      "*",
    );
    return () => window.removeEventListener("message", receive);
  }, [pin]);
  async function act(action: string) {
    try {
      const result = await request({
        action: html ? "comment" : "view",
        key: id,
        password,
        entry: {
          uid: crypto.randomUUID(),
          note: [action, target, note].filter(Boolean).join(" · "),
          done: false,
          date: new Date().toISOString(),
        },
      });
      if (html) {
        report("Feedback received");
        setNote("");
        select("");
        setPin(false);
      } else {
        setHtml(result.html);
        report("");
      }
    } catch (e) {
      report(String(e));
    }
  }
  return (
    <main className="wc">
      <div className="wc-row wc-top">
        <h3>Design review</h3>
        {!html ? (
          <>
            <input
              style={{ maxWidth: 360 }}
              type="password"
              aria-label="Review passcode"
              placeholder="Passcode"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button onClick={() => act("view")}>Open preview</button>
          </>
        ) : (
          <>
            {[0, 768, 390].map((w) => (
              <button
                key={w}
                onClick={() => resize(w)}
                data-active={width === w}
              >
                {w || "Desktop"}
              </button>
            ))}
            <button aria-pressed={pin} onClick={() => setPin(!pin)}>
              {pin ? "Cancel pin" : "Pin feedback"}
            </button>
            <input
              placeholder="Section or element"
              aria-label="Section"
              style={{ maxWidth: 180 }}
              value={target}
              onChange={(e) => select(e.target.value)}
            />
            <input
              style={{ maxWidth: 300 }}
              placeholder="Write feedback"
              aria-label="Comment"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
            <button
              disabled={!note.trim()}
              onClick={() => act("Changes requested")}
            >
              Request changes
            </button>
            <button className="solid" onClick={() => act("Design approved")}>
              Approve design
            </button>
          </>
        )}
        <p role="status">{msg}</p>
      </div>
      {html && (
        <div className="wc-frame" style={{ height: "85vh" }}>
          <iframe
            sandbox="allow-scripts"
            ref={canvas}
            title="Design"
            onLoad={() =>
              canvas.current?.contentWindow?.postMessage(
                { kind: "inspect", active: pin },
                "*",
              )
            }
            srcDoc={html}
            style={{ width: width || "100%" }}
          />
        </div>
      )}
    </main>
  );
}
