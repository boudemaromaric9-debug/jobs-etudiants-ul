import { Link } from "@tanstack/react-router";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { landingImages } from "@/lib/landing-data";
import { CountUp } from "@/components/motion-primitives";
import { useLandingStats } from "@/lib/landing-queries";

export function HeroSection() {
  const stats = useLandingStats();
  const metrics = stats.data ? [
    { value: stats.data.active_students, label: "étudiants actifs" },
    { value: stats.data.open_activities, label: "missions ouvertes" },
    { value: stats.data.hours_worked, label: "heures validées" },
  ] : [];
  return <section className="landing-hero relative overflow-hidden">
    <div className="mx-auto grid max-w-[1344px] items-center gap-12 px-5 pb-12 pt-16 sm:px-8 lg:grid-cols-[1fr_1.08fr] lg:gap-24 lg:px-16 lg:pb-20 lg:pt-20">
      <div className="hero-copy">
        <h1 className="mt-6 font-display text-[clamp(3.1rem,5.3vw,5rem)] font-extrabold leading-[1.04] tracking-[-0.055em] text-foreground">
          <span className="block">Étudier, servir</span><span className="block">son campus,</span>
        <span className="landing-title-gradient block">gagner dignement</span>
        </h1>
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
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border shadow-card">
          <img src={landingImages.hero} alt="Étudiants entretenant le campus" fetchPriority="high" className="h-full w-full object-cover" />
        </div>
      </div>
    </div>
  </section>;
}


