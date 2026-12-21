import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Leaf, Play, Sparkles, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { landingImages } from "@/lib/landing-data";
import { CountUp } from "@/components/motion-primitives";
import { useLandingStats, usePublicActivities } from "@/lib/landing-queries";
import { fcfa } from "@/lib/format";

export function HeroSection() {
  const stats = useLandingStats();
  const activities = usePublicActivities();
  const next = activities.data?.[0];
  const metrics = stats.data ? [
    { value: stats.data.active_students, label: "étudiants actifs" },
    { value: stats.data.open_activities, label: "missions ouvertes" },
    { value: stats.data.hours_worked, label: "heures validées" },
  ] : [];
  return <section className="landing-hero relative overflow-hidden">
    <div className="mx-auto grid max-w-[1344px] items-center gap-12 px-5 pb-12 pt-16 sm:px-8 lg:grid-cols-[1fr_1.08fr] lg:gap-24 lg:px-16 lg:pb-20 lg:pt-20">
      <div className="hero-copy">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 p-1 pr-4 text-sm font-medium shadow-sm">
          <span className="inline-flex items-center gap-1 rounded-full bg-gold/20 px-2 py-0.5 text-xs font-semibold text-gold-foreground dark:text-gold"><Sparkles className="size-3" /> Officiel</span>
          Programme de l'Université de Lomé
        </div>
        <h1 className="mt-6 font-display text-[clamp(3.1rem,5.3vw,5rem)] font-extrabold leading-[1.04] tracking-[-0.055em] text-foreground">
          <span className="block">Étudier, servir</span><span className="block">son campus,</span>
          <span className="landing-title-gradient block bg-clip-text text-transparent">gagner dignement</span>
        </h1>
        <div aria-hidden="true" className="mt-12 size-3 bg-gold" />
        <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">JOBS ÉTUDIANTS connecte les étudiants de l'Université de Lomé aux missions rémunérées d'entretien du campus. Un campus propre, des étudiants actifs, un avenir responsable.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button asChild size="lg" className="rounded-full px-7 shadow-xl shadow-primary/20"><Link to="/auth" search={{ mode: "signup" } as never}>Rejoindre le programme <ArrowRight className="ml-2 size-4" /></Link></Button>
          <Button asChild size="lg" variant="outline" className="rounded-full px-6"><a href="#fonctionnement"><Play className="mr-2 size-4" />Comment ça marche</a></Button>
        </div>
        {!!metrics.length && <dl className="mt-12 grid grid-cols-3 gap-3 border-t border-border pt-6" aria-label="Chiffres du programme">
          {metrics.map(item => <div key={item.label}><dt className="font-display text-2xl font-extrabold sm:text-3xl">{Number.isInteger(item.value) ? <CountUp value={item.value} /> : item.value.toLocaleString("fr-FR")}</dt><dd className="mt-1 text-xs text-muted-foreground">{item.label}</dd></div>)}
        </dl>}
      </div>
      <div className="hero-photo relative mx-3 lg:mx-0">
        <div className="relative aspect-[.96] overflow-hidden rounded-[2rem] border border-border shadow-xl">
          <img src={landingImages.hero} alt="Étudiants entretenant le campus" fetchPriority="high" className="h-full w-full object-cover" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
          <div className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-2 text-sm font-semibold text-slate-900 shadow-md"><Leaf className="size-4 text-emerald-700" /> Campus propre · Université de Lomé</div>
        </div>
        {stats.data && <div className="landing-float-card landing-float-payment absolute -left-5 top-8 flex items-center gap-3 rounded-3xl border border-border bg-card px-4 py-3 shadow-lg">
          <span className="grid size-10 place-items-center rounded-full bg-emerald-500/15 text-emerald-700"><Wallet className="size-5" /></span>
          <div><p className="text-xs text-muted-foreground">Versé aux étudiants</p><p className="font-bold">{fcfa(stats.data.student_payments)}</p></div>
        </div>}
        {next && <a href="#activites" className="landing-float-card landing-float-mission absolute -right-5 bottom-[15%] max-w-56 rounded-3xl border border-border bg-card px-4 py-3 shadow-lg">
          <p className="flex items-center gap-2 text-sm font-semibold"><BadgeCheck className="size-4 text-primary" /> Mission ouverte</p>
          <p className="mt-2 font-semibold">{next.titre}</p><p className="mt-1 text-xs text-muted-foreground">{next.places_restantes} places · {next.lieu}</p>
        </a>}
      </div>
    </div>
  </section>;
}


