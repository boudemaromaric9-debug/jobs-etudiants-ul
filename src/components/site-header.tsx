import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { UlLogo } from "@/components/ul-logo";
import { useTheme } from "@/components/theme-provider";
import { landingNav } from "@/lib/landing-data";

export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("#programme");
  const { theme, setTheme } = useTheme();
  useEffect(() => {
    let frame = 0;
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      headerRef.current?.style.setProperty("--page-progress", String(scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0));
      let current = "#programme";
      for (const item of landingNav) {
        const section = document.getElementById(item.href.slice(1));
        if (section && section.getBoundingClientRect().top <= 140) current = item.href;
      }
      setActive(current);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("hashchange", schedule);
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("hashchange", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return (
    <header ref={headerRef} className="sticky top-0 z-40 bg-background/90 backdrop-blur-xl">
      <div aria-hidden="true" className="landing-scroll-progress" />
      <div className="mx-auto flex max-w-[1344px] items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-16">
        <Link to="/" className="shrink-0"><UlLogo variant="full" showTagline /></Link>
        <nav aria-label="Navigation principale" className="hidden items-center gap-0.5 rounded-full border border-border bg-background/70 p-1 text-sm font-medium shadow-sm lg:flex">
          {landingNav.map((item) => (
            <a key={item.href} href={item.href} aria-current={active === item.href ? "location" : undefined}
              onClick={() => setActive(item.href)}
              className={active === item.href ? "rounded-full bg-secondary px-4 py-2 text-foreground" : "rounded-full px-4 py-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <Button asChild variant="ghost" size="sm" className="rounded-full"><Link to="/auth">Se connecter</Link></Button>
          <Button asChild size="sm" className="rounded-full px-5 shadow-lg shadow-primary/20"><Link to="/auth" search={{ mode: "signup" } as never}>S'inscrire <ArrowRight className="ml-1 size-4" /></Link></Button>
        </div>
        <button type="button" className="rounded-lg p-2 lg:hidden" aria-label="Menu de navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>
      {menuOpen && <div className="border-t border-border px-5 py-4 lg:hidden">
        <nav aria-label="Navigation mobile" className="flex flex-col gap-3 text-sm font-medium">
          {landingNav.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
          <Link to="/classement" onClick={() => setMenuOpen(false)}>Classement</Link>
          <button type="button" className="text-left" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Sun className="mr-2 inline size-4" /> : <Moon className="mr-2 inline size-4" />}Changer de thème
          </button>
          <Button asChild variant="outline"><Link to="/auth" onClick={() => setMenuOpen(false)}>Se connecter</Link></Button>
          <Button asChild><Link to="/auth" search={{ mode: "signup" } as never} onClick={() => setMenuOpen(false)}>S'inscrire</Link></Button>
        </nav>
      </div>}
    </header>
  );
}



