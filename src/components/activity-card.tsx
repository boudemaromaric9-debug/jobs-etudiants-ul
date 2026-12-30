import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Clock, MapPin, Users, type LucideIcon } from "lucide-react";
import { SpotlightCard } from "@/components/spotlight-card";

type ActivityCardProps = {
  activity: {
    id?: string;
    title: string;
    description?: string | null;
    tag: string;
    icon: LucideIcon;
    duration?: string;
    schedule?: string;
    location?: string | null;
    spots?: number;
    pay?: string;
    payLabel?: string;
  };
};

function ActivityCard({ activity }: ActivityCardProps) {
  const Icon = activity.icon;
  return <SpotlightCard className="flex h-full flex-col p-6">
    <div className="flex items-start justify-between gap-3">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
        <Icon aria-hidden="true" className="size-5" />
      </span>
      <span className="rounded-lg border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">{activity.tag}</span>
    </div>
    <h3 className="mt-5 font-display text-xl font-bold">{activity.title}</h3>
    {activity.description && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{activity.description}</p>}
    <div className="mt-5 flex flex-1 flex-col gap-2.5 text-sm text-muted-foreground">
      {activity.location && <span className="inline-flex items-start gap-2"><MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />{activity.location}</span>}
      {activity.schedule && <span className="inline-flex items-start gap-2"><CalendarDays aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />{activity.schedule}</span>}
      {activity.duration && <span className="inline-flex items-center gap-2"><Clock aria-hidden="true" className="size-4 text-primary" />{activity.duration}</span>}
      {activity.spots !== undefined && <span className="inline-flex items-center gap-2"><Users aria-hidden="true" className="size-4 text-primary" />{activity.spots} places disponibles</span>}
    </div>
    <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-5">
      <div><p className="text-xs text-muted-foreground">{activity.payLabel ?? "Rémunération"}</p><p className="mt-1 font-semibold">{activity.pay ?? "Précisée dans l’offre"}</p></div>
      <Link to="/activites" aria-label={`Voir la mission : ${activity.title}`} className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-[#173b2e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
        Voir la mission <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </div>
  </SpotlightCard>;
}

export { ActivityCard };
export type { ActivityCardProps };
