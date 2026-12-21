import * as React from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

function Trace({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="trace" className={cn("flex w-full min-w-0 flex-col gap-2", className)} {...props} />;
}
function TraceLine({ className, status, ...props }: React.ComponentProps<"span"> & { status?: "running" | "error" | "pending" }) {
  return <span data-slot="trace-line" data-status={status} className={cn("flex w-fit max-w-full min-w-0 items-center gap-2 text-sm text-muted-foreground", status === "error" && "text-destructive", status === "pending" && "opacity-60", className)} {...props} />;
}
function TraceIcon({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="trace-icon" aria-hidden="true" className={cn("flex size-4 shrink-0 items-center justify-center [&>svg]:size-4", className)} {...props} />;
}
function TraceTitle({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="trace-title" className={cn("min-w-0 truncate", className)} {...props} />;
}
function TraceDescription({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="trace-description" className={cn("shrink-0 text-muted-foreground tabular-nums", className)} {...props} />;
}
function TraceCollapsible({ className, ...props }: React.ComponentProps<typeof Collapsible>) {
  return <Collapsible data-slot="trace-collapsible" className={cn("flex w-full min-w-0 flex-col", className)} {...props} />;
}
function TraceCollapsibleTrigger({ className, children, ...props }: React.ComponentProps<typeof CollapsibleTrigger>) {
  return <CollapsibleTrigger data-slot="trace-collapsible-trigger" className={cn("group/trace-trigger flex w-fit max-w-full items-center gap-1 rounded-md text-left text-sm text-muted-foreground hover:text-foreground focus-visible:outline focus-visible:outline-2", className)} {...props}>
    {children}<TraceIcon className="transition-transform group-aria-expanded/trace-trigger:rotate-90"><ChevronRight /></TraceIcon>
  </CollapsibleTrigger>;
}
function TraceCollapsibleContent({ className, children, ...props }: React.ComponentProps<typeof CollapsibleContent>) {
  return <CollapsibleContent data-slot="trace-collapsible-content" {...props}>
    <div className={cn("mt-2 mb-1 ml-2 border-l border-border pr-1 pl-4 text-sm leading-relaxed text-muted-foreground", className)}>{children}</div>
  </CollapsibleContent>;
}
export { Trace, TraceLine, TraceIcon, TraceTitle, TraceDescription, TraceCollapsible, TraceCollapsibleTrigger, TraceCollapsibleContent };