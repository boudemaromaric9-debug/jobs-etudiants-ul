import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
const markerVariants = cva("flex w-full items-center gap-2 text-sm text-muted-foreground", {
  variants: { variant: { default: "", separator: "before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border", border: "border-b border-border pb-2" } },
  defaultVariants: { variant: "default" },
});
function Marker({ className, variant = "default", ...props }: React.ComponentProps<"div"> & VariantProps<typeof markerVariants>) {
  return <div data-slot="marker" data-variant={variant} className={cn(markerVariants({ variant }), className)} {...props} />;
}
function MarkerIcon({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="marker-icon" aria-hidden="true" className={cn("size-4 shrink-0 [&>svg]:size-4", className)} {...props} />;
}
function MarkerContent({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="marker-content" className={cn("min-w-0 break-words", className)} {...props} />;
}
export { Marker, MarkerIcon, MarkerContent, markerVariants };