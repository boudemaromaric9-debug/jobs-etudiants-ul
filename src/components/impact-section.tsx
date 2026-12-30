import { BadgeCheck, ClipboardCheck, Smartphone, Users } from "lucide-react";
import { CountUp } from "@/components/motion-primitives";
import { useLandingStats } from "@/lib/landing-queries";

export function ImpactSection() {
  const query = useLandingStats();
  const stats = query.data;
  const indicators = stats ? [
    { icon: Users, value: stats.active_students, label: "Étudiants actifs" },
    { icon: ClipboardCheck, value: stats.attended_sessions, label: "Participations validées" },
    { icon: BadgeCheck, value: stats.open_activities, label: "Missions ouvertes" },
  ] : null;
  const commitments = [
    { icon: ClipboardCheck, title: "Missions encadrées", text: "Chaque participation est suivie par une équipe du programme." },
    { icon: Smartphone, title: "Paiement Mobile Money", text: "Les modalités de rémunération sont précisées pour chaque mission." },
    { icon: BadgeCheck, title: "Attestation officielle", text: "L’engagement étudiant peut être reconnu par le programme." },
  ];

  return <section id="impact" className="scroll-mt-24 bg-[#1f4e3d] py-20 text-white sm:py-28">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="max-w-3xl">
        <h2 className="font-display text-3xl font-bold sm:text-4xl lg:text-5xl">Un campus plus propre, un engagement reconnu.</h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">Des missions utiles à la communauté étudiante, organisées dans un cadre clair et suivies par le programme.</p>
      </div>
      {indicators ? <dl className="mt-10 grid gap-3 md:grid-cols-3">
        {indicators.map(({ icon: Icon, value, label }) => <div key={label} className="rounded-xl border border-white/20 bg-white/8 p-6">
          <Icon aria-hidden="true" className="size-5 text-white/80" /><dt className="mt-5 text-sm text-white/80">{label}</dt><dd className="mt-1 font-display text-4xl font-bold">{Number.isInteger(value) ? <CountUp value={value} /> : value.toLocaleString("fr-FR")}</dd>
        </div>)}
      </dl> : <div className="mt-10 grid gap-3 md:grid-cols-3">
        {commitments.map(({ icon: Icon, title, text }) => <article key={title} className="rounded-xl border border-white/20 bg-white/8 p-6">
          <Icon aria-hidden="true" className="size-5 text-white/80" /><h3 className="mt-5 font-display text-xl font-semibold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-white/80">{text}</p>
        </article>)}
      </div>}
    </div>
  </section>;
}
