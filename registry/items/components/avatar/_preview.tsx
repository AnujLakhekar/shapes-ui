"use client";

import * as React from "react";

import { Avatar, type AvatarShapeTypes } from "./avatar";

const VARIANTS: AvatarShapeTypes[] = ["squircle", "chamfer", "hexagon", "circle", "square"];

const SIZES = ["sm", "md", "lg"] as const;
type AvatarSize = (typeof SIZES)[number];

export function Preview() {
  const [type, setType] = React.useState<AvatarShapeTypes>("squircle");
  const [size, setSize] = React.useState<AvatarSize>("lg");

  return (
    <div className="flex w-full flex-col items-center gap-6 py-4">
      <div className="flex items-center gap-4">
        {/* DiceBear generated seed */}
        <Avatar
          type={type}
          size={size}
          fallbackName="Anuj Lakhekar"
          className="border border-border"
        />

        {/* Initials-only fallback */}
        <Avatar
          type={type}
          size={size}
          fallbackName="Shapes UI"
          disableDicebear
          className="border border-border"
        />
      </div>

      {/* Shape switcher */}
      <div className="flex flex-wrap justify-center gap-1.5">
        {VARIANTS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setType(item)}
            className={`border px-2.5 py-1 font-mono text-xs transition-colors ${
              type === item
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-background text-muted-foreground hover:text-foreground"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Size switcher */}
      <div className="flex items-center gap-1.5">
        {SIZES.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSize(s)}
            className={`border px-2 py-0.5 font-mono text-[11px] uppercase transition-colors ${
              size === s
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-background text-muted-foreground hover:text-foreground"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
