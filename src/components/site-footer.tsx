import { Mail, MapPin, Phone } from "lucide-react";
import { UlLogo } from "@/components/ul-logo";
import { landingNav } from "@/lib/landing-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-[1344px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr] lg:px-16">
        <div>
          <UlLogo variant="full" showTagline />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Le programme officiel d'emplois étudiants de l'Université de Lomé pour un campus propre, vert et responsable.
          </p>
        </div>
        <nav aria-label="Navigation de pied de page">
          <p className="text-sm font-semibold text-foreground">Navigation</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-2 text-sm text-muted-foreground">
            {landingNav.map((item) => <li key={item.href}><a href={item.href} className="transition-colors hover:text-primary">{item.label}</a></li>)}
          </ul>
        </nav>
        <div>
          <p className="text-sm font-semibold text-foreground">Contact</p>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><MapPin className="size-4 shrink-0 text-primary" /> Bd Eyadéma, Lomé, Togo</li>
            <li><a href="mailto:jobs@univ-lome.tg" className="flex items-center gap-2 hover:text-primary"><Mail className="size-4 shrink-0 text-primary" /> jobs@univ-lome.tg</a></li>
            <li><a href="tel:+22822255094" className="flex items-center gap-2 hover:text-primary"><Phone className="size-4 shrink-0 text-primary" /> +228 22 25 50 94</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1344px] flex-col justify-between gap-3 px-5 py-6 text-xs text-muted-foreground sm:flex-row sm:px-8 lg:px-16">
          <p>© 2026 Université de Lomé — JOBS ÉTUDIANTS. Tous droits réservés.</p>
          <p>Mentions légales · Confidentialité</p>
        </div>
      </div>
    </footer>
  );
}

