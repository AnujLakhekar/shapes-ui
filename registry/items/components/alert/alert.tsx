"use client";

import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

const alertVariants = cva(
  "group/alert relative grid w-full gap-0.5 px-4 py-3 text-left text-sm transition-all has-data-[slot=alert-action]:pr-18 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2.5 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "border border-white/15 bg-neutral-900/95 text-white",
        destructive:
          "border border-red-500/30 bg-red-950/90 text-red-200 *:data-[slot=alert-description]:text-red-300/90 *:[svg]:text-red-400",
      },
      shape: {
        chamfer:
          "border-0 [clip-path:polygon(10px_0%,calc(100%-10px)_0%,100%_10px,100%_calc(100%-10px),calc(100%-10px)_100%,10px_100%,0%_calc(100%-10px),0%_10px)]",
        ticket:
          "border-0 [clip-path:polygon(0%_0%,100%_0%,100%_calc(50%-6px),calc(100%-6px)_50%,100%_calc(50%+6px),100%_100%,0%_100%,0%_calc(50%+6px),6px_50%,0%_calc(50%-6px))]",
        squircle: "rounded-[20px] [corner-shape:squircle]",
        square: "rounded-none",
        pill: "rounded-full px-5",
      },
    },
    defaultVariants: {
      variant: "default",
      shape: "chamfer",
    },
  },
);

export type AlertShapeTypes = NonNullable<VariantProps<typeof alertVariants>["shape"]>;

export interface AlertRootProps
  extends React.ComponentProps<"div">, VariantProps<typeof alertVariants> {}

function AlertRoot({
  className,
  variant = "default",
  shape = "chamfer",
  ...props
}: AlertRootProps) {
  return (
    <div
      data-slot="alert"
      data-shape={shape}
      role="alert"
      className={cn(alertVariants({ variant, shape }), className)}
      {...props}
    />
  );
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "font-mono text-xs font-semibold tracking-wider uppercase group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground",
        className,
      )}
      {...props}
    />
  );
}

function AlertDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "text-sm text-balance text-neutral-300 md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-white [&_p:not(:last-child)]:mb-4",
        className,
      )}
      {...props}
    />
  );
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn("absolute top-2.5 right-3", className)}
      {...props}
    />
  );
}

const Alert = Object.assign(AlertRoot, {
  Root: AlertRoot,
  Title: AlertTitle,
  Description: AlertDescription,
  Action: AlertAction,
});

export { Alert, AlertRoot, AlertTitle, AlertDescription, AlertAction, alertVariants };
export default Alert;
