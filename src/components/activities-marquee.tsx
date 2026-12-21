import { usePublicActivities } from "@/lib/landing-queries";
import { activityDisplay } from "@/lib/public-activity-display";

export function ActivitiesMarquee() {
  const query = usePublicActivities();
  const activities = (query.data ?? []).slice(0, 12).map(activityDisplay);
  if (!activities.length) return null;

  // Repeat short lists so each half covers the viewport and the loop stays seamless.
  const repeats = Math.max(1, Math.ceil(8 / activities.length));
  return (
    <section aria-label="Missions ouvertes" className="landing-marquee relative overflow-hidden border-y border-border bg-secondary/40 py-5">
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-secondary to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-secondary to-transparent" />
      <div className="landing-marquee-window overflow-hidden">
        <div className="landing-marquee-track flex w-max">
          {[0, 1].map(copy => (
            <ul key={copy} aria-hidden={copy === 1 ? true : undefined} className="landing-marquee-copy flex min-w-[100vw] shrink-0 items-center justify-around gap-8 pr-8">
              {Array.from({ length: repeats }, (_, repeat) => activities.map(({ id, icon: Icon, titre }) => (
                <li key={repeat + "-" + id} aria-hidden={repeat > 0 ? true : undefined} className="flex shrink-0 items-center gap-3 text-muted-foreground">
                  <Icon aria-hidden="true" className="size-5 text-primary" />
                  <span className="whitespace-nowrap font-display text-base font-semibold">{titre}</span>
                  <span aria-hidden="true" className="ml-4 size-1.5 rounded-full bg-gold" />
                </li>
              )))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

