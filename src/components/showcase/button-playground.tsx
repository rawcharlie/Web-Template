"use client";

import { useState } from "react";
import { ArrowRight, Download, MessageCircle, Plus, Sparkles } from "lucide-react";
import { Checkbox } from "@/components/forms/checkbox";
import { Input } from "@/components/forms/input";
import { Select } from "@/components/forms/select";
import { CopyButton } from "@/components/showcase/copy-button";
import {
  Button,
  type ButtonSize,
  type ButtonVariant,
} from "@/components/ui/button";

const VARIANTS: ButtonVariant[] = [
  "primary",
  "secondary",
  "soft",
  "outline",
  "ghost",
  "success",
  "warning",
  "danger",
  "link",
];

const SIZES: ButtonSize[] = [
  "xs",
  "sm",
  "md",
  "lg",
  "xl",
  "icon-sm",
  "icon",
  "icon-lg",
];

const ICON_CHOICES = {
  none: { label: "None", jsx: null, node: null },
  plus: {
    label: "Plus (+)",
    jsx: '<Plus className="h-4 w-4" />',
    node: <Plus className="h-4 w-4" />,
  },
  whatsapp: {
    label: "MessageCircle (WhatsApp)",
    jsx: '<MessageCircle className="h-4 w-4" />',
    node: <MessageCircle className="h-4 w-4" />,
  },
  download: {
    label: "Download",
    jsx: '<Download className="h-4 w-4" />',
    node: <Download className="h-4 w-4" />,
  },
  arrow: {
    label: "ArrowRight",
    jsx: '<ArrowRight className="h-4 w-4" />',
    node: <ArrowRight className="h-4 w-4" />,
  },
  sparkles: {
    label: "Sparkles",
    jsx: '<Sparkles className="h-4 w-4" />',
    node: <Sparkles className="h-4 w-4" />,
  },
} as const;

type IconChoice = keyof typeof ICON_CHOICES;

export function ButtonPlayground() {
  const [variant, setVariant] = useState<ButtonVariant>("primary");
  const [size, setSize] = useState<ButtonSize>("md");
  const [label, setLabel] = useState("Get Started");
  const [iconChoice, setIconChoice] = useState<IconChoice>("plus");
  const [iconPosition, setIconPosition] = useState<"left" | "right">("left");
  const [pill, setPill] = useState(false);
  const [fullWidth, setFullWidth] = useState(false);
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const isIconOnly = size === "icon" || size === "icon-sm" || size === "icon-lg";
  const pickedIcon = ICON_CHOICES[iconChoice];

  const propParts: string[] = [];
  if (variant !== "primary") propParts.push(`variant="${variant}"`);
  if (size !== "md") propParts.push(`size="${size}"`);
  if (pill) propParts.push("pill");
  if (fullWidth) propParts.push("fullWidth");
  if (loading) propParts.push("loading");
  if (disabled) propParts.push("disabled");

  if (!isIconOnly && pickedIcon.jsx) {
    propParts.push(
      iconPosition === "left"
        ? `leftIcon={${pickedIcon.jsx}}`
        : `rightIcon={${pickedIcon.jsx}}`
    );
  }
  if (isIconOnly) {
    propParts.push(`aria-label="${label || "Action button"}"`);
  }

  const propsString = propParts.length > 0 ? ` ${propParts.join(" ")}` : "";
  const iconChild = pickedIcon.jsx ?? '<Plus className="h-4 w-4" />';
  const jsxSnippet = isIconOnly
    ? `<Button${propsString}>\n  ${iconChild}\n</Button>`
    : `<Button${propsString}>\n  ${label || "Button"}\n</Button>`;

  return (
    <div className="grid gap-6 rounded-2xl border border-border bg-surface-elevated p-5 shadow-sm lg:grid-cols-12 sm:p-6">
      <div className="flex flex-col justify-between gap-4 lg:col-span-7">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-foreground">
            Interactive Button Builder
          </p>
          <p className="text-xs text-muted-foreground">
            Customize options on the right and copy the generated JSX below.
          </p>
        </div>

        <div className="flex min-h-44 items-center justify-center rounded-xl border border-border bg-surface p-6">
          <Button
            variant={variant}
            size={size}
            pill={pill}
            fullWidth={fullWidth}
            loading={loading}
            disabled={disabled}
            leftIcon={!isIconOnly && iconPosition === "left" ? pickedIcon.node : undefined}
            rightIcon={!isIconOnly && iconPosition === "right" ? pickedIcon.node : undefined}
            aria-label={isIconOnly ? label || "Action button" : undefined}
          >
            {isIconOnly ? (pickedIcon.node ?? <Plus className="h-4 w-4" />) : label || "Button"}
          </Button>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs text-muted-foreground">
              Generated JSX
            </span>
            <CopyButton value={jsxSnippet} label="Copy JSX" copiedLabel="Copied" />
          </div>
          <pre className="overflow-x-auto rounded-lg border border-border bg-surface p-3.5 font-mono text-xs leading-6 text-foreground">
            <code>{jsxSnippet}</code>
          </pre>
        </div>
      </div>

      <div className="space-y-4 rounded-xl border border-border bg-surface p-4 lg:col-span-5">
        <div className="grid gap-3 sm:grid-cols-2">
          <Select
            label="Variant"
            value={variant}
            onChange={(event) => setVariant(event.target.value as ButtonVariant)}
            options={VARIANTS.map((value) => ({ value, label: value }))}
          />
          <Select
            label="Size"
            value={size}
            onChange={(event) => setSize(event.target.value as ButtonSize)}
            options={SIZES.map((value) => ({ value, label: value }))}
          />
        </div>

        <Input
          label={isIconOnly ? "Accessible label (aria-label)" : "Button text"}
          value={label}
          onChange={(event) => setLabel(event.target.value)}
        />

        <div className="grid gap-3 sm:grid-cols-2">
          <Select
            label="Icon"
            value={iconChoice}
            onChange={(event) => setIconChoice(event.target.value as IconChoice)}
            options={Object.entries(ICON_CHOICES).map(([key, item]) => ({
              value: key,
              label: item.label,
            }))}
          />
          <Select
            label="Icon side"
            value={iconPosition}
            disabled={isIconOnly || iconChoice === "none"}
            onChange={(event) =>
              setIconPosition(event.target.value as "left" | "right")
            }
            options={[
              { value: "left", label: "Left" },
              { value: "right", label: "Right" },
            ]}
          />
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <Checkbox
            label="Pill rounded"
            checked={pill}
            onChange={(event) => setPill(event.target.checked)}
          />
          <Checkbox
            label="Full width"
            checked={fullWidth}
            onChange={(event) => setFullWidth(event.target.checked)}
          />
          <Checkbox
            label="Loading"
            checked={loading}
            onChange={(event) => setLoading(event.target.checked)}
          />
          <Checkbox
            label="Disabled"
            checked={disabled}
            onChange={(event) => setDisabled(event.target.checked)}
          />
        </div>
      </div>
    </div>
  );
}
