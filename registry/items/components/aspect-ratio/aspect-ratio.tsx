import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

const shapeVariants = cva(
  "group relative overflow-hidden bg-muted transition-all duration-300 ease-out select-none",
  {
    variants: {
      variant: {
        square: "aspect-square rounded-none",
        squircle: "aspect-square rounded-[28%] [corner-shape:squircle]",
        circle: "aspect-square rounded-full",
        chamfer:
          "aspect-square [clip-path:polygon(12%_0%,88%_0%,100%_12%,100%_88%,88%_100%,12%_100%,0%_88%,0%_12%)]",
        hexagon:
          "aspect-[1/1.15] [clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)]",
        arch: "aspect-[3/4] rounded-t-full rounded-b-lg",
      },
      interactive: {
        true: "cursor-pointer hover:scale-[1.02] active:scale-[0.98]",
        false: "",
      },
    },
    defaultVariants: {
      variant: "squircle",
      interactive: false,
    },
  },
);

export interface AspectProperties
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof shapeVariants> {
  label?: string;
  src?: string;
  alt?: string;
}

const Aspect = React.forwardRef<HTMLDivElement, AspectProperties>(
  ({ className, label, src, alt, variant, interactive, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        data-shape={variant}
        className={cn(shapeVariants({ variant, interactive }), className)}
        {...props}
      >
        {src ? (
          <img
            src={src}
            alt={alt || label || "Shape media"}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          children
        )}

        {label && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-border/50 bg-background/85 px-3 py-1 text-xs font-medium tracking-wide whitespace-nowrap shadow-sm backdrop-blur-md">
            {label}
          </div>
        )}
      </div>
    );
  },
);

Aspect.displayName = "Aspect";

export { Aspect, shapeVariants };
