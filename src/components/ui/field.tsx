import * as React from "react";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

function FieldSet({ className, ...props }: React.ComponentProps<"fieldset">) {
  return <fieldset data-slot="field-set" className={cn("flex min-w-0 flex-col gap-4", className)} {...props} />;
}
function FieldLegend({ className, ...props }: React.ComponentProps<"legend">) {
  return <legend data-slot="field-legend" className={cn("mb-3 font-display font-semibold", className)} {...props} />;
}
function FieldGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="field-group" className={cn("flex w-full flex-col gap-5", className)} {...props} />;
}
function Field({ className, orientation = "vertical", ...props }: React.ComponentProps<"div"> & { orientation?: "vertical" | "horizontal" }) {
  return <div data-slot="field" data-orientation={orientation}
    className={cn("group/field flex gap-2", orientation === "vertical" ? "flex-col" : "items-center", className)} {...props} />;
}
function FieldContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="field-content" className={cn("flex min-w-0 flex-1 flex-col gap-1", className)} {...props} />;
}
function FieldLabel({ className, ...props }: React.ComponentProps<typeof Label>) {
  return <Label data-slot="field-label" className={className} {...props} />;
}
function FieldTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="field-title" className={cn("text-sm font-medium", className)} {...props} />;
}
function FieldDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="field-description" className={cn("text-sm text-muted-foreground", className)} {...props} />;
}
function FieldError({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="field-error" role="alert" className={cn("text-sm text-destructive", className)} {...props} />;
}
function FieldSeparator({ className, children, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="field-separator" className={cn("relative flex items-center", className)} {...props}>
    <Separator />{children && <span className="absolute left-1/2 -translate-x-1/2 bg-background px-2 text-xs text-muted-foreground">{children}</span>}
  </div>;
}
export { FieldSet, FieldLegend, FieldGroup, Field, FieldContent, FieldLabel, FieldTitle, FieldDescription, FieldError, FieldSeparator };