import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="input-group" role="group" className={cn("flex w-full min-w-0 items-center gap-2 rounded-lg border border-input bg-background px-3 focus-within:ring-2 focus-within:ring-ring/40", className)} {...props} />;
}
function InputGroupAddon({ className, align = "inline-start", ...props }: React.ComponentProps<"div"> & { align?: "inline-start" | "inline-end" | "block-start" | "block-end" }) {
  return <div data-slot="input-group-addon" data-align={align} className={cn("flex shrink-0 items-center gap-1 text-muted-foreground", align === "inline-end" && "order-last", className)} {...props} />;
}
function InputGroupButton({ className, size = "sm", variant = "ghost", ...props }: React.ComponentProps<typeof Button>) {
  return <Button data-slot="input-group-button" size={size} variant={variant} className={className} {...props} />;
}
function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="input-group-text" className={cn("text-sm text-muted-foreground", className)} {...props} />;
}
function InputGroupInput({ className, ...props }: React.ComponentProps<typeof Input>) {
  return <Input data-slot="input-group-input" className={cn("min-w-0 flex-1 border-0 bg-transparent px-0 focus-visible:ring-0", className)} {...props} />;
}
function InputGroupTextarea({ className, ...props }: React.ComponentProps<typeof Textarea>) {
  return <Textarea data-slot="input-group-textarea" className={cn("min-w-0 flex-1 border-0 bg-transparent px-0 focus-visible:ring-0", className)} {...props} />;
}
export { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupInput, InputGroupTextarea };