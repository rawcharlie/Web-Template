import { directions, directionNames } from "./directions";
import { useState } from "react";
import { art } from "./patterns";
import {
  brandSettings,
  fonts,
  palettes,
  inkFor,
  buttonRadius,
  surfaceShadow,
  type Workspace,
  type BrandSettings,
} from "./model";
import { change, current, update } from "./store";

export function BrandStudio({ w }: { w: Workspace }) {
  const p = current(w);
  const kits = w.brandKits ?? [];
  const [name, setName] = useState("");
  const [message, report] = useState("");
  const patch = (values: Partial<BrandSettings>) => {
    report("");
    change(w, values);
  };
  const spacing = p.spacing ?? 100;
  const scale = p.typeScale ?? 100;
  return (
    <>
      <div
        className="wc-brand-sample"
        style={{
          background: p.dark ? "#101523" : "#f5f6fa",
          padding: (18 * spacing) / 100,
          fontFamily: p.font,
          color: p.dark ? "white" : "#151727",
        }}
      >
        <div
          style={{
            borderRadius: p.radius,
            boxShadow: surfaceShadow(p),
            background: p.dark ? "#202739" : "white",
            padding: (18 * spacing) / 100,
          }}
        >
          <small
            style={{
              background: p.secondary,
              color: inkFor(p.secondary),
              padding: "3px 9px",
              borderRadius: 4,
            }}
          >
            Brand preview
          </small>
          <div
            style={{
              fontFamily: p.heading || p.font,
              fontSize: (32 * scale) / 100,
              lineHeight: 1.16,
              marginBlock: 10,
              fontWeight: 600,
            }}
          >
            {p.name || "Your brand"}
          </div>
          <div style={{ fontSize: (14 * scale) / 100 }}>
            {p.description ||
              "Headings, body text and actions in your project."}
          </div>
          <span
            style={{
              display: "inline-block",
              marginTop: 14,
              background: p.primary,
              color: inkFor(p.primary),
              borderRadius: buttonRadius(p),
              padding: "8px 16px",
              fontWeight: 600,
            }}
          >
            Get in touch →
          </span>
        </div>
      </div>
      <h3>Design styles</h3>
      <p>
        Apply a coordinated palette, typography, spacing and corner style. Undo
        restores your previous settings.
      </p>
      <div className="wc-grid">
        {directionNames.map((name) => {
          const { settings, brief } = directions[name];
          return (
            <button
              type="button"
              key={name}
              title={brief}
              onClick={() => patch(settings)}
              style={{
                fontFamily: settings.heading,
                borderRadius: Math.min(16, settings.radius),
              }}
            >
              <span
                className="swatch"
                style={{ background: settings.primary }}
              />
              {name}
            </button>
          );
        })}
      </div>
      <h3>Brand kits</h3>
      <form
        className="wc-row"
        onSubmit={(e) => {
          e.preventDefault();
          const label = name.trim();
          if (!label) return;
          const existing = kits.find(
            (k) => k.name.toLowerCase() === label.toLowerCase(),
          );
          if (
            existing &&
            !confirm(
              "Replace the saved design settings for " + existing.name + "?",
            )
          )
            return;
          const kit = {
            uid: existing?.uid ?? crypto.randomUUID(),
            name: label,
            settings: brandSettings(p),
          };
          update({
            ...w,
            brandKits: [kit, ...kits.filter((k) => k !== existing)],
          });
          setName("");
          report("Kit saved · " + label);
        }}
      >
        <input
          className="grow"
          value={name}
          maxLength={60}
          placeholder="Name this kit"
          aria-label="Kit name"
          onChange={(e) => setName(e.target.value)}
        />
        <button className="solid" disabled={!name.trim()}>
          Save kit
        </button>
      </form>
      <p>
        Only design settings are saved. Applying a kit keeps client details,
        logo and individual element edits. Undo restores the previous style.
      </p>
      {kits.map((kit) => (
        <div key={kit.uid} className="wc-row">
          <span
            className="swatch"
            style={{ background: kit.settings.primary }}
          />
          <span
            className="swatch"
            style={{ background: kit.settings.secondary }}
          />
          <strong className="grow">{kit.name}</strong>
          <button
            aria-label={"Apply " + kit.name}
            onClick={() => {
              patch(brandSettings(kit.settings));
              report("Applied " + kit.name + " to " + p.name);
            }}
          >
            Apply
          </button>
          <button
            aria-label={"Delete " + kit.name}
            onClick={() => {
              if (
                confirm(
                  "Delete this saved kit? Applied designs will stay unchanged.",
                )
              ) {
                update({ ...w, brandKits: kits.filter((k) => k !== kit) });
                report("Kit removed");
              }
            }}
          >
            Delete
          </button>
        </div>
      ))}
      {message && <p role="status">{message}</p>}
      <h3>Palette presets</h3>
      <div className="wc-row">
        {Object.entries(palettes).map(([key, [primary, secondary, font]]) => (
          <button
            key={key}
            data-active={p.primary === primary && p.secondary === secondary}
            onClick={() =>
              patch({ primary, secondary, font: font as BrandSettings["font"] })
            }
          >
            <span style={{ background: primary }} className="swatch" />
            {key}
          </button>
        ))}
      </div>
      <div className="wc-grid">
        {(["primary", "secondary"] as const).map((k) => (
          <label key={k}>
            {k} · {p[k]}
            <input
              type="color"
              value={p[k]}
              onChange={(e) => patch({ [k]: e.target.value })}
            />
          </label>
        ))}
        <label>
          Heading font
          <select
            value={p.heading ?? ""}
            onChange={(e) =>
              patch({
                heading: (e.target.value ||
                  undefined) as BrandSettings["heading"],
              })
            }
          >
            <option value="">Inherit design</option>
            {fonts.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </label>
        <label>
          Body font
          <select
            value={p.font}
            onChange={(e) =>
              patch({ font: e.target.value as BrandSettings["font"] })
            }
          >
            {fonts.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </label>
        <label>
          Type scale · {scale}%
          <input
            type="range"
            min={85}
            max={120}
            step={5}
            value={scale}
            onChange={(e) => patch({ typeScale: +e.target.value })}
          />
        </label>
        <label>
          Spacing · {spacing}%
          <input
            type="range"
            min={75}
            max={140}
            step={5}
            value={spacing}
            onChange={(e) => patch({ spacing: +e.target.value })}
          />
        </label>
        <label>
          Button shape
          <select
            value={p.buttonShape ?? "Original"}
            onChange={(e) =>
              patch({
                buttonShape: e.target.value as BrandSettings["buttonShape"],
              })
            }
          >
            {["Original", "Square", "Rounded", "Pill"].map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
        </label>
        <label>
          Card shadows
          <select
            value={p.elevation ?? "Original"}
            onChange={(e) =>
              patch({ elevation: e.target.value as BrandSettings["elevation"] })
            }
          >
            {["Original", "Flat", "Soft", "Lifted"].map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
        </label>
        <label>
          Radius · {p.radius}px
          <input
            type="range"
            min={0}
            max={60}
            value={p.radius}
            onChange={(e) => patch({ radius: +e.target.value })}
          />
        </label>
        <label>
          Art direction
          <select
            value={p.style || ""}
            onChange={(e) => patch({ style: e.target.value || undefined })}
          >
            <option value="">Original</option>
            {Object.keys(art).map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
        </label>
      </div>
      <label>
        <input
          type="checkbox"
          checked={p.dark}
          onChange={() => patch({ dark: !p.dark })}
        />{" "}
        Dark canvas
      </label>
      <p>
        Templates with custom CSS may set their own fonts or spacing. Check the
        page at mobile and desktop widths.
      </p>
    </>
  );
}
