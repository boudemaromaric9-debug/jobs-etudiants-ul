import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const bubbleVariants = cva("group/bubble relative flex w-fit max-w-[80%] min-w-0 flex-col gap-1", {
  variants: {
    variant: {
      default: "[&>[data-slot=bubble-content]]:bg-primary [&>[data-slot=bubble-content]]:text-primary-foreground",
      secondary: "[&>[data-slot=bubble-content]]:bg-secondary [&>[data-slot=bubble-content]]:text-secondary-foreground",
      muted: "[&>[data-slot=bubble-content]]:bg-muted",
      tinted: "[&>[data-slot=bubble-content]]:bg-primary/10",
      outline: "[&>[data-slot=bubble-content]]:border-border",
      ghost: "[&>[data-slot=bubble-content]]:bg-transparent [&>[data-slot=bubble-content]]:border-transparent",
      destructive: "[&>[data-slot=bubble-content]]:bg-destructive/10 [&>[data-slot=bubble-content]]:text-destructive",
    },
  },
  defaultVariants: { variant: "default" },
});
function BubbleGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="bubble-group" className={cn("flex min-w-0 flex-col gap-2", className)} {...props} />;
}
function Bubble({ className, variant = "default", align = "start", ...props }: React.ComponentProps<"div"> &
  VariantProps<typeof bubbleVariants> & { align?: "start" | "end" }) {
  return <div data-slot="bubble" data-variant={variant} data-align={align}
    className={cn(bubbleVariants({ variant }), align === "end" && "self-end", className)} {...props} />;
}
function BubbleContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="bubble-content" className={cn("w-fit max-w-full rounded-xl border border-transparent px-3 py-2 text-sm leading-relaxed break-words", className)} {...props} />;
}
function BubbleReactions({ className, align = "end", side = "bottom", ...props }: React.ComponentProps<"div"> &
  { align?: "start" | "end"; side?: "top" | "bottom" }) {
  return <div data-slot="bubble-reactions" data-align={align} data-side={side}
    className={cn("absolute z-10 flex items-center gap-1 rounded-full bg-muted px-1.5 py-0.5 text-sm ring-2 ring-card",
      align === "start" ? "left-3" : "right-3", side === "top" ? "top-0 -translate-y-3/4" : "bottom-0 translate-y-3/4", className)} {...props} />;
}
export { BubbleGroup, Bubble, BubbleContent, BubbleReactions };