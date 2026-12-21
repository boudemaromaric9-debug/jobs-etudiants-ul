import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { usePublicActivities } from "@/lib/landing-queries";
import { activityDisplay } from "@/lib/public-activity-display";
export function ActivitiesMarquee() {
  const [paused, setPaused] = useState(false);
  const query = usePublicActivities();
  const activities = (query.data ?? []).slice(0, 12).map(activityDisplay);
  if (!activities.length) return null;
  return <section aria-label="Missions ouvertes" className={"landing-marquee group/marquee relative overflow-hidden border-y border-border bg-secondary/40 py-5" + (paused ? " is-paused" : "")}>
    <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-secondary to-transparent" />
    <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-secondary to-transparent" />
    <div className="landing-marquee-window overflow-hidden"><div className="landing-marquee-track flex w-max">
      {[0, 1].map(copy => <ul key={copy} aria-hidden={copy === 1 ? true : undefined} className="landing-marquee-copy flex shrink-0 items-center gap-8 pr-8">
        {activities.map(({ id, icon: Icon, titre }) => <li key={id} className="flex shrink-0 items-center gap-3 text-muted-foreground">
          <Icon aria-hidden="true" className="size-5 text-primary" /><span className="whitespace-nowrap font-display text-base font-semibold">{titre}</span>
          <span aria-hidden="true" className="ml-4 size-1.5 rounded-full bg-gold" />
        </li>)}
      </ul>)}
    </div></div>
    <button type="button" aria-label={paused ? "Reprendre le défilement" : "Mettre le défilement en pause"} aria-pressed={paused}
      onClick={() => setPaused(!paused)} className="absolute right-3 top-1/2 z-20 grid size-8 -translate-y-1/2 place-items-center rounded-full border border-border bg-background text-muted-foreground">
      {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
    </button>
  </section>;
}

