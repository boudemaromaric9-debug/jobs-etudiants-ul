import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Clock, Users, type LucideIcon } from "lucide-react";
import { SpotlightCard } from "@/components/spotlight-card";

type ActivityCardProps = {
  activity: { title: string; description: string; tag: string; icon: LucideIcon; duration?: string; spots?: number; pay?: string };
};
function ActivityCard({ activity }: ActivityCardProps) {
  const Icon = activity.icon;
  return <SpotlightCard className="flex h-full flex-col p-6">
    <div className="flex items-start justify-between gap-3">
      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-primary to-blue-700 text-primary-foreground shadow-lg shadow-primary/20">
        <Icon aria-hidden="true" className="size-5" />
      </span>
      <span className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">{activity.tag}</span>
    </div>
    <h3 className="mt-5 font-display text-xl font-bold">{activity.title}</h3>
    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{activity.description}</p>
    {(activity.duration || activity.spots !== undefined) && <div className="mt-5 flex flex-wrap gap-4 text-sm text-muted-foreground">
      {activity.duration && <span className="inline-flex items-center gap-1.5"><Clock className="size-4" />{activity.duration}</span>}
      {activity.spots !== undefined && <span className="inline-flex items-center gap-1.5"><Users className="size-4" />{activity.spots} places</span>}
    </div>}
    <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-5">
      {activity.pay ? <div><p className="text-xs text-muted-foreground">Rémunération</p><p className="font-semibold">{activity.pay}</p></div> :
        <span className="text-xs text-muted-foreground">Type de mission</span>}
      <Link to="/activites" aria-label={"Découvrir le programme : " + activity.title}
        className="grid size-10 place-items-center rounded-full border border-border bg-background transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-2">
        <ArrowUpRight aria-hidden="true" className="size-4" />
      </Link>
    </div>
  </SpotlightCard>;
}
export { ActivityCard };
export type { ActivityCardProps };
