import { useState } from "react";
import { ActivityCard } from "@/components/activity-card";
import { usePublicActivities } from "@/lib/landing-queries";
import { activityDisplay } from "@/lib/public-activity-display";
import { formatDate } from "@/lib/format";

const filters = ["Toutes", "Intérieur", "Extérieur", "Environnement", "Autre"] as const;
export function ActivitiesSection() {
  const query = usePublicActivities();
  const [filter, setFilter] = useState<(typeof filters)[number]>("Toutes");
  const activities = (query.data ?? []).map(activityDisplay);
  const list = filter === "Toutes" ? activities : activities.filter(a => a.tag === filter);
  return (
    <section id="activites" className="scroll-mt-24 border-y border-border bg-secondary/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="landing-eyebrow">Activités</div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl">Les missions ouvertes sur le campus.</h2>
            <p className="mt-4 text-muted-foreground">Consultez les créneaux et places disponibles.</p>
          </div>
          <div role="group" aria-label="Filtrer les activités" className="flex w-fit flex-wrap gap-1 rounded-2xl border border-border bg-background p-1 sm:rounded-full">
            {filters.map(f => <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}
              className={"rounded-full px-4 py-2 text-sm font-medium " + (filter === f ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>{f}</button>)}
          </div>
        </div>
        {query.isLoading && query.fetchStatus === "fetching" && <p className="mt-10">Chargement des missions…</p>}
        {query.isError && <p className="mt-10 text-muted-foreground">Missions indisponibles. <button className="underline" onClick={() => query.refetch()}>Réessayer</button></p>}
        {!query.data && query.fetchStatus === "idle" && !query.isError && <p className="mt-10 text-muted-foreground">Les missions seront affichées lorsque la connexion aux données sera configurée.</p>}
        {query.isSuccess && list.length === 0 && <p className="mt-10 text-muted-foreground">Aucune mission ouverte dans cette catégorie.</p>}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((a, index) => <div key={a.id} className="landing-card-enter h-full" style={{ animationDelay: Math.min(index * 60, 300) + "ms" }}>
            <ActivityCard activity={{ ...a, title: a.titre, description: [a.description, formatDate(a.date_activite) + " · " + a.schedule + " · " + a.lieu].filter(Boolean).join(" — "), spots: a.places_restantes }} />
          </div>)}
        </div>
      </div>
    </section>
  );
}


