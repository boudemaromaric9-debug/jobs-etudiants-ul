import { Users, Wallet, ShieldCheck } from "lucide-react";
import { landingImages } from "@/lib/landing-data";
import { useLandingStats } from "@/lib/landing-queries";
const features = [
  { icon: Users, title: "Inscription simple", description: "Créez votre profil étudiant et soumettez-le à la validation de l’administration." },
  { icon: Wallet, title: "Rémunération transparente", description: "Consultez les montants des missions et retrouvez vos heures et vos gains dans votre espace." },
  { icon: ShieldCheck, title: "Reconnaissance officielle", description: "Retrouvez vos attestations de participation dans votre espace étudiant." },
];
export function ProgramSection() {
  const stats = useLandingStats();
  return <section id="programme" className="scroll-mt-24 py-20 sm:py-32">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="max-w-2xl"><div className="landing-eyebrow">Le programme</div>
        <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">Pensé pour la simplicité <span className="text-muted-foreground">et la transparence.</span></h2>
        <p className="mt-4 text-muted-foreground">Une plateforme qui valorise l’engagement étudiant avec un suivi des missions et des rémunérations.</p>
      </div>
      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <div className="group relative min-h-[320px] overflow-hidden rounded-3xl border border-border lg:row-span-2">
          <img src={landingImages.planting} alt="Illustration de plantation sur le campus" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
          <div className="relative flex h-full flex-col justify-end p-7 text-white"><h3 className="font-display text-3xl font-bold">Des missions encadrées.</h3></div>
        </div>
        {features.map(({ icon: Icon, title, description }) => <article key={title} className="rounded-3xl border border-border bg-card p-7 shadow-card">
          <span className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary"><Icon className="size-5" /></span>
          <h3 className="mt-6 font-display text-xl font-bold">{title}</h3><p className="mt-2 text-muted-foreground">{description}</p>
        </article>)}
        <article className="rounded-3xl border border-border bg-card p-7 shadow-card">
          <h3 className="text-sm text-muted-foreground">Missions cette semaine</h3>
          <p className="mt-2 font-display text-3xl font-bold">{stats.data?.weekly_activities ?? "—"}</p>
          <p className="mt-2 text-sm text-muted-foreground">Missions ouvertes, fermées ou terminées cette semaine.</p>
        </article>
      </div>
    </div>
  </section>;
}

