import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 font-mono text-xs font-medium tracking-wider whitespace-nowrap uppercase transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 active:scale-[0.98]",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 active:scale-[0.98]",
        outline:
          "border border-input bg-background text-foreground hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      shape: {
        chamfer:
          "border-0 [clip-path:polygon(7px_0%,calc(100%-7px)_0%,100%_7px,100%_calc(100%-7px),calc(100%-7px)_100%,7px_100%,0%_calc(100%-7px),0%_7px)]",
        squircle: "rounded-[12px] [corner-shape:squircle]",
        square: "rounded-none",
        pill: "rounded-full",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 px-3 text-[11px]",
        lg: "h-10 px-6",
        icon: "size-9",
      },
    },
    compoundVariants: [
      // Give outline buttons a subtle surface fill when clipped so edges remain visible
      {
        variant: "outline",
        shape: "chamfer",
        className: "bg-muted/70 hover:bg-muted",
      },
    ],
    defaultVariants: {
      variant: "default",
      shape: "chamfer",
      size: "default",
    },
  },
);

export type ButtonShapeTypes = NonNullable<VariantProps<typeof buttonVariants>["shape"]>;

export interface ButtonProps extends ButtonPrimitive.Props, VariantProps<typeof buttonVariants> {}

function Button({
  className,
  variant = "default",
  shape = "chamfer",
  size = "default",
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      data-shape={shape}
      className={cn(buttonVariants({ variant, shape, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
export default Button;
