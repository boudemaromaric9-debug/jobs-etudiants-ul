import * as React from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type Direction = "start" | "end";
type ScrollerState = {
  viewport: React.RefObject<HTMLDivElement | null>;
  atStart: boolean;
  atEnd: boolean;
  scrollTo: (direction: Direction) => void;
};
const ScrollerContext = React.createContext<ScrollerState | null>(null);
function useMessageScroller() {
  const context = React.useContext(ScrollerContext);
  if (!context) throw new Error("MessageScrollerProvider is required");
  return context;
}
function useMessageScrollerScrollable() {
  const { atStart, atEnd } = useMessageScroller();
  return !atStart || !atEnd;
}
function useMessageScrollerVisibility(direction: Direction = "end") {
  const { atStart, atEnd } = useMessageScroller();
  return direction === "start" ? !atStart : !atEnd;
}
function MessageScrollerProvider({ children }: { children: React.ReactNode }) {
  const viewport = React.useRef<HTMLDivElement>(null);
  const [edges, setEdges] = React.useState({ atStart: true, atEnd: true });
  const update = React.useCallback(() => {
    const el = viewport.current;
    if (!el) return;
    const next = { atStart: el.scrollTop <= 2, atEnd: el.scrollHeight - el.clientHeight - el.scrollTop <= 2 };
    setEdges((prev) => prev.atStart === next.atStart && prev.atEnd === next.atEnd ? prev : next);
  }, []);
  const scrollTo = React.useCallback((direction: Direction) => {
    const el = viewport.current;
    if (el) el.scrollTo({ top: direction === "start" ? 0 : el.scrollHeight, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }, []);
  React.useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    return () => { el.removeEventListener("scroll", update); observer.disconnect(); };
  }, [update]);
  return <ScrollerContext.Provider value={{ viewport, ...edges, scrollTo }}>{children}</ScrollerContext.Provider>;
}
function MessageScroller({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="message-scroller" className={cn("relative flex min-h-0 flex-col overflow-hidden", className)} {...props} />;
}
function MessageScrollerViewport({ className, ...props }: React.ComponentProps<"div">) {
  const { viewport } = useMessageScroller();
  return <div ref={viewport} data-slot="message-scroller-viewport" className={cn("min-h-0 flex-1 overflow-y-auto overscroll-contain", className)} {...props} />;
}
function MessageScrollerContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="message-scroller-content" className={cn("flex min-h-full flex-col gap-4", className)} {...props} />;
}
function MessageScrollerItem({ className, scrollAnchor = false, ...props }: React.ComponentProps<"div"> & { scrollAnchor?: boolean }) {
  return <div data-slot="message-scroller-item" data-scroll-anchor={scrollAnchor} className={cn("min-w-0 shrink-0", className)} {...props} />;
}
function MessageScrollerButton({ direction = "end", className, children, ...props }: React.ComponentProps<typeof Button> & { direction?: Direction }) {
  const { scrollTo } = useMessageScroller();
  const visible = useMessageScrollerVisibility(direction);
  if (!visible) return null;
  return <Button type="button" variant="secondary" size="icon" data-slot="message-scroller-button"
    className={cn("absolute left-1/2 -translate-x-1/2 rounded-full shadow-md", direction === "start" ? "top-4" : "bottom-4", className)}
    onClick={() => scrollTo(direction)} aria-label={direction === "start" ? "Défiler vers le début" : "Défiler vers la fin"} {...props}>
    {children ?? (direction === "start" ? <ArrowUp /> : <ArrowDown />)}
  </Button>;
}
export { MessageScrollerProvider, MessageScroller, MessageScrollerViewport, MessageScrollerContent, MessageScrollerItem, MessageScrollerButton, useMessageScroller, useMessageScrollerScrollable, useMessageScrollerVisibility };