import * as React from "react";
import { cn } from "@/lib/utils";

function SpotlightCard({ className, children, ...props }: React.ComponentProps<"div">) {
  function handleMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--spot-x", (event.clientX - rect.left) + "px");
    event.currentTarget.style.setProperty("--spot-y", (event.clientY - rect.top) + "px");
  }
  return <div className={cn("group/spot relative isolate overflow-hidden rounded-3xl border border-border bg-card transition-colors hover:border-primary/30", className)}
    {...props} onMouseMove={handleMove}>
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity group-hover/spot:opacity-100 motion-reduce:transition-none"
      style={{ background: "radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), color-mix(in oklch, var(--primary) 12%, transparent), transparent 60%)" }} />
    {children}
  </div>;
}
export { SpotlightCard };