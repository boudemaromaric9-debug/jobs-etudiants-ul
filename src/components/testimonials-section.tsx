import { Quote } from "lucide-react";
import { useLandingContent } from "@/lib/landing-queries";
export function TestimonialsSection() {
  const q = useLandingContent("testimonial");
  if (!q.data?.length) return null;
  return <section id="temoignages" className="border-y border-border bg-secondary/30 py-24 sm:py-32">
    <div className="mx-auto max-w-7xl px-5 sm:px-8"><div className="mx-auto max-w-2xl text-center">
      <div className="landing-eyebrow">Témoignages</div><h2 className="mt-3 font-display text-3xl font-bold md:text-5xl">Ils en parlent mieux que nous.</h2>
    </div><div className="mt-10 grid gap-5 md:grid-cols-3">
      {q.data.map(item => <figure key={item.id} className="flex flex-col rounded-3xl border border-border bg-card p-7 shadow-card">
        <Quote aria-hidden="true" className="size-8 text-primary/40" /><blockquote className="mt-4 flex-1 leading-relaxed">« {item.body} »</blockquote>
        <figcaption className="mt-6 border-t border-border pt-5 text-sm font-semibold text-muted-foreground">{item.title}</figcaption>
      </figure>)}
    </div></div>
  </section>;
}

