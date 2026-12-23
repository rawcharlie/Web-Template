import { useState } from "react";

export function ViewportSettings({
  width,
  breakpoint,
  apply,
}: {
  width: number;
  breakpoint: number;
  apply: (size: number, breakpoint: number) => void;
}) {
  const [size, setSize] = useState(String(width || 1440));
  const [cutoff, setCutoff] = useState(String(breakpoint));
  return (
    <form
      className="wc-viewport"
      onSubmit={(e) => {
        e.preventDefault();
        apply(Number(size), Number(cutoff));
      }}
    >
      <h2>Responsive preview</h2>
      <label>
        Preview width (px)
        <input
          required
          type="number"
          min={280}
          max={3840}
          value={size}
          onChange={(e) => setSize(e.target.value)}
        />
      </label>
      <div className="wc-row">
        {[320, 390, 768, 1024, 1440, 1920].map((px) => (
          <button
            key={px}
            data-active={Number(size) === px}
            type="button"
            onClick={() => setSize(String(px))}
          >
            {px}
          </button>
        ))}
      </div>
      <label>
        Project breakpoint (px)
        <input
          required
          type="number"
          min={320}
          max={1600}
          value={cutoff}
          onChange={(e) => setCutoff(e.target.value)}
        />
      </label>
      <p>
        Below this width Studio applies mobile spacing and hides desktop-only
        layers. This setting is saved with the project and included in exports.
        Components keep their own CSS breakpoints.
      </p>
      <div className="wc-row">
        <button
          type="button"
          onClick={() => setSize(String(Number(cutoff) - 1))}
        >
          Just below
        </button>
        <button type="button" onClick={() => setSize(cutoff)}>
          At breakpoint
        </button>
        <button type="button" onClick={() => setCutoff("640")}>
          Reset to 640
        </button>
      </div>
      <button className="solid">Apply and fit</button>
    </form>
  );
}
