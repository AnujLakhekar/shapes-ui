"use client";

import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

const avatarVariants = cva(
  "relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-neutral-900 font-medium text-white transition-transform duration-200 select-none",
  {
    variants: {
      type: {
        circle: "rounded-full",
        squircle: "rounded-[28%] [corner-shape:squircle]",
        hexagon: "[clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)]",
        chamfer:
          "[clip-path:polygon(16%_0%,84%_0%,100%_16%,100%_84%,84%_100%,16%_100%,0%_84%,0%_16%)]",
        square: "rounded-none",
      },
      size: {
        sm: "size-8 text-[10px]",
        md: "size-10 text-xs",
        lg: "size-14 text-sm",
      },
    },
    defaultVariants: {
      type: "squircle",
      size: "md",
    },
  },
);

export type AvatarShapeTypes = NonNullable<VariantProps<typeof avatarVariants>["type"]>;

export interface AvatarProps
  extends
    Omit<React.HTMLAttributes<HTMLDivElement>, "children">,
    VariantProps<typeof avatarVariants> {
  src?: string | null;
  alt?: string;
  fallback?: string;
  fallbackName?: string;
  disableDicebear?: boolean;
}

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function Avatar({
  src,
  alt = "",
  fallbackName = "",
  fallback,
  disableDicebear = false,
  type = "squircle",
  size = "md",
  className,
  ...props
}: AvatarProps) {
  const initials = fallbackName ? getInitials(fallbackName) : "";
  const imageKey = `${src ?? ""}|${fallback ?? ""}|${fallbackName}`;

  return (
    <div data-shape={type} className={cn(avatarVariants({ type, size }), className)} {...props}>
      <AvatarImage
        key={imageKey}
        src={src}
        alt={alt || fallbackName}
        fallback={fallback}
        fallbackName={fallbackName}
        initials={initials}
        disableDicebear={disableDicebear}
      />
    </div>
  );
}

interface AvatarImageProps {
  src?: string | null;
  alt?: string;
  fallback?: string;
  fallbackName?: string;
  initials?: string;
  disableDicebear?: boolean;
}

export function AvatarImage({
  src,
  alt = "",
  fallback,
  fallbackName = "",
  initials,
  disableDicebear = false,
}: AvatarImageProps) {
  const [srcError, setSrcError] = React.useState(false);
  const [fallbackError, setFallbackError] = React.useState(false);
  const [dicebearError, setDicebearError] = React.useState(false);

  // 1. Primary image
  if (src && !srcError) {
    return (
      <img
        src={src}
        alt={alt}
        onError={() => setSrcError(true)}
        className="size-full object-cover"
      />
    );
  }

  // 2. Custom fallback image URL
  if (fallback && !fallbackError) {
    return (
      <img
        src={fallback}
        alt={alt}
        onError={() => setFallbackError(true)}
        className="size-full object-cover"
      />
    );
  }

  // 3. Generated DiceBear avatar when a seed name is provided
  if (!disableDicebear && fallbackName && !dicebearError) {
    const seed = encodeURIComponent(fallbackName.trim());
    return (
      <img
        src={`https://api.dicebear.com/9.x/lorelei/svg?seed=${seed}`}
        alt={alt}
        onError={() => setDicebearError(true)}
        className="size-full object-cover"
      />
    );
  }

  // 4. Offline / final text initials fallback
  return initials ? <span className="font-mono tracking-wider uppercase">{initials}</span> : null;
}

export { avatarVariants };
