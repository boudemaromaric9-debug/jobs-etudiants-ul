import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const attachmentVariants = cva(
  "group/attachment relative flex w-fit max-w-full min-w-0 shrink-0 flex-wrap rounded-xl border bg-card text-card-foreground",
  {
    variants: {
      size: { default: "gap-2 p-2 text-sm", sm: "gap-2 p-1.5 text-xs", xs: "gap-1.5 rounded-lg p-1 text-xs" },
      orientation: { horizontal: "items-center", vertical: "w-24 flex-col" },
    },
    defaultVariants: { size: "default", orientation: "horizontal" },
  },
);

function Attachment({ className, size, orientation, state = "done", ...props }: React.ComponentProps<"div"> &
  VariantProps<typeof attachmentVariants> & { state?: "idle" | "uploading" | "processing" | "error" | "done" }) {
  return <div data-slot="attachment" data-state={state} data-size={size ?? "default"} data-orientation={orientation ?? "horizontal"}
    className={cn(attachmentVariants({ size, orientation }), state === "error" && "border-destructive/40", className)} {...props} />;
}
function AttachmentMedia({ className, variant = "icon", ...props }: React.ComponentProps<"div"> & { variant?: "icon" | "image" }) {
  return <div data-slot="attachment-media" data-variant={variant}
    className={cn("relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted [&>img]:size-full [&>img]:object-cover", className)} {...props} />;
}
function AttachmentContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="attachment-content" className={cn("min-w-0 flex-1 leading-tight", className)} {...props} />;
}
function AttachmentTitle({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="attachment-title" className={cn("block truncate font-medium", className)} {...props} />;
}
function AttachmentDescription({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="attachment-description" className={cn("mt-0.5 block truncate text-xs text-muted-foreground", className)} {...props} />;
}
function AttachmentActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="attachment-actions" className={cn("relative z-20 flex shrink-0 items-center", className)} {...props} />;
}
function AttachmentAction({ variant = "ghost", size = "icon", ...props }: React.ComponentProps<typeof Button>) {
  return <Button data-slot="attachment-action" variant={variant} size={size} {...props} />;
}
function AttachmentTrigger({ className, type = "button", ...props }: React.ComponentProps<"button">) {
  return <button data-slot="attachment-trigger" type={type} className={cn("absolute inset-0 z-10 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring", className)} {...props} />;
}
function AttachmentGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="attachment-group" className={cn("flex min-w-0 gap-3 overflow-x-auto py-1", className)} {...props} />;
}
export { Attachment, AttachmentGroup, AttachmentMedia, AttachmentContent, AttachmentTitle, AttachmentDescription, AttachmentActions, AttachmentAction, AttachmentTrigger };