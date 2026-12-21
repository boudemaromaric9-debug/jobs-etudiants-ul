import * as React from "react";
import { cn } from "@/lib/utils";

function useReducedMotion() {
  const [reduced, setReduced] = React.useState(true);
  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return reduced;
}
function useInView() {
  const ref = React.useRef<HTMLDivElement>(null);
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => {
    if (!ref.current || typeof IntersectionObserver === "undefined") { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { threshold: 0.1 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}
function Reveal({ children, className, delay = 0, y = 24 }: {
  children: React.ReactNode; className?: string; delay?: number; y?: number;
}) {
  const { ref, visible } = useInView();
  const reduced = useReducedMotion();
  return <div ref={ref} className={className} style={{
    opacity: reduced || visible ? 1 : 0,
    transform: reduced || visible ? "none" : "translateY(" + y + "px)",
    transition: reduced ? "none" : "opacity .7s ease " + delay + "s, transform .7s ease " + delay + "s",
  }}>{children}</div>;
}
function Stagger({ children, className }: { children: React.ReactNode; className?: string }) {
  return <Reveal className={className}>{React.Children.map(children, (child, index) =>
    React.isValidElement<{ delay?: number }>(child) ? React.cloneElement(child, { delay: index * 0.08 }) : child
  )}</Reveal>;
}
function StaggerItem({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return <Reveal className={className} delay={delay}>{children}</Reveal>;
}
function CountUp({ value, suffix = "", duration = 1.8 }: { value: number; suffix?: string; duration?: number }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = React.useState(value);
  const reduced = useReducedMotion();
  React.useEffect(() => {
    const el = ref.current;
    if (!el || reduced || typeof IntersectionObserver === "undefined" || duration <= 0) { setDisplay(value); return; }
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      let start: number | undefined;
      const tick = (time: number) => {
        start ??= time;
        const progress = Math.min((time - start) / (duration * 1000), 1);
        setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(el);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [value, duration, reduced]);
  return <span ref={ref} className="tabular-nums">{display.toLocaleString("fr-FR")}{suffix}</span>;
}
function SectionHeading({ eyebrow, title, description, tone = "primary", align = "left", className }: {
  eyebrow: string; title: React.ReactNode; description?: string; tone?: "primary" | "gold" | "leaf";
  align?: "left" | "center"; className?: string;
}) {
  return <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
    <span className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest",
      tone === "gold" ? "bg-amber-500/10 text-amber-700 dark:text-amber-300" : tone === "leaf" ? "bg-green-500/10 text-green-700 dark:text-green-300" : "bg-primary/10 text-primary")}>
      {eyebrow}
    </span>
    <h2 className="mt-5 font-display text-3xl font-bold text-balance sm:text-4xl lg:text-5xl">{title}</h2>
    {description && <p className="mt-4 text-muted-foreground sm:text-lg">{description}</p>}
  </Reveal>;
}
export { Reveal, Stagger, StaggerItem, CountUp, SectionHeading };