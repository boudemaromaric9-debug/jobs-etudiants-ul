import type { ComponentProps } from "react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";

function Toast({ className, ...props }: ComponentProps<"div">) {
  return <div role="status" data-slot="toast" className={cn("rounded-2xl border border-border bg-popover p-4 text-popover-foreground shadow-lg", className)} {...props} />;
}

function ToastContent({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="toast-content" className={cn("flex items-center gap-3", className)} {...props} />;
}

function ToastTitle({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="toast-title" className={cn("text-sm font-medium", className)} {...props} />;
}

function ToastDescription({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="toast-description" className={cn("text-sm text-muted-foreground", className)} {...props} />;
}

export { Toaster, toast, Toast, ToastContent, ToastTitle, ToastDescription };
