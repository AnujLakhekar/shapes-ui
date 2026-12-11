"use client";

import * as React from "react";

import { Aspect, type AspectProperties } from "./aspect-ratio";

type ShapeVariant = NonNullable<AspectProperties["variant"]>;

const VARIANTS: ShapeVariant[] = ["squircle", "chamfer", "hexagon", "circle", "arch", "square"];

export function Preview() {
  const [variant, setVariant] = React.useState<ShapeVariant>("squircle");

  return (
    <div className="flex w-full flex-col items-center gap-6 py-4">
      <div className="w-52">
        <Aspect
          variant={variant}
          label={variant.toUpperCase()}
          className="border border-border bg-gradient-to-br from-neutral-800 via-neutral-900 to-black"
        >
          <div className="flex h-full w-full items-center justify-center font-mono text-xs text-muted-foreground">
            {variant}
          </div>
        </Aspect>
      </div>

      <div className="flex flex-wrap justify-center gap-1.5">
        {VARIANTS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setVariant(item)}
            className={`border px-2.5 py-1 font-mono text-xs transition-colors ${
              variant === item
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-background text-muted-foreground hover:text-foreground"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
