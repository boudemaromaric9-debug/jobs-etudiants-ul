import * as React from "react";
import { cn } from "@/lib/utils";
function MessageGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="message-group" className={cn("flex min-w-0 flex-col gap-2", className)} {...props} />;
}
function Message({ className, align = "start", ...props }: React.ComponentProps<"div"> & { align?: "start" | "end" }) {
  return <div data-slot="message" data-align={align} className={cn("flex w-full min-w-0 gap-2 text-sm", align === "end" && "flex-row-reverse", className)} {...props} />;
}
function MessageAvatar({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="message-avatar" className={cn("flex size-8 shrink-0 items-center justify-center self-end overflow-hidden rounded-full bg-muted", className)} {...props} />;
}
function MessageContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="message-content" className={cn("flex min-w-0 flex-1 flex-col gap-2", className)} {...props} />;
}
function MessageHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="message-header" className={cn("flex items-center px-3 text-xs font-medium text-muted-foreground", className)} {...props} />;
}
function MessageFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="message-footer" className={cn("flex items-center px-3 text-xs font-medium text-muted-foreground", className)} {...props} />;
}
export { MessageGroup, Message, MessageAvatar, MessageContent, MessageFooter, MessageHeader };