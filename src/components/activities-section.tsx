import { useState } from "react";
import { Brush, Leaf, Recycle } from "lucide-react";
import { ActivityCard } from "@/components/activity-card";
import { usePublicActivities } from "@/lib/landing-queries";
import { activityDisplay } from "@/lib/public-activity-display";
import { formatDate } from "@/lib/format";

const filters = ["Toutes", "Intérieur", "Extérieur", "Environnement", "Autre"] as const;
const sampleActivities = [
  { id: "sample-green", title: "Entretien des espaces verts", description: "Entretien des jardins et des allées du campus.", tag: "Extérieur", icon: Leaf, location: "Campus central · Espaces verts", schedule: "Créneaux communiqués par l’équipe", pay: "Selon le barème", payLabel: "Indemnité indicative" },
  { id: "sample-amphi", title: "Nettoyage des amphithéâtres", description: "Préparation des salles et remise en état après les activités.", tag: "Intérieur", icon: Brush, location: "Amphithéâtres · Université de Lomé", schedule: "Selon le planning des salles", pay: "Selon le barème", payLabel: "Indemnité indicative" },
  { id: "sample-waste", title: "Collecte et tri des déchets", description: "Collecte sélective et entretien des points de tri.", tag: "Environnement", icon: Recycle, location: "Campus Nord · Points de collecte", schedule: "Créneaux publiés pour chaque mission", pay: "Selon le barème", payLabel: "Indemnité indicative" },
];

export function ActivitiesSection() {
  const query = usePublicActivities();
  const [filter, setFilter] = useState<(typeof filters)[number]>("Toutes");
  const hasPublishedActivities = Boolean(query.data?.length);
  const activities = hasPublishedActivities
    ? query.data!.map(activityDisplay).map((activity) => ({
        ...activity,
        title: activity.titre,
        location: activity.lieu,
        schedule: `${formatDate(activity.date_activite)} · ${activity.schedule}`,
        payLabel: "Rémunération",
      }))
    : sampleActivities;
  const list = filter === "Toutes" ? activities : activities.filter((activity) => activity.tag === filter);

  return (
    <section id="activites" className="scroll-mt-24 border-y border-border bg-secondary/35 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">Les missions ouvertes sur le campus.</h2>
            <p className="mt-4 text-muted-foreground">Consultez les missions, leurs lieux, leurs créneaux et leur rémunération.</p>
          </div>
          <div role="group" aria-label="Filtrer les activités" className="flex w-fit flex-wrap gap-1 rounded-xl border border-border bg-card p-1">
            {filters.map((item) => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)} className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${filter === item ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"}`}>{item}</button>)}
          </div>
        </div>
        {query.isLoading && query.fetchStatus === "fetching" && <p className="mt-7 text-sm text-muted-foreground">Chargement des missions publiées…</p>}
        {!hasPublishedActivities && <p className="mt-7 text-sm text-muted-foreground">Exemples de missions du programme. Les offres ouvertes apparaîtront ici après leur publication.</p>}
        {hasPublishedActivities && list.length === 0 && <p className="mt-8 text-muted-foreground">Aucune mission dans cette catégorie pour le moment.</p>}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((activity, index) => <div key={activity.id} className="landing-card-enter h-full" style={{ animationDelay: `${Math.min(index * 60, 300)}ms` }}><ActivityCard activity={activity} /></div>)}
        </div>
      </div>
    </section>
  );
}
