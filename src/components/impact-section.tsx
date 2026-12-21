import { Users, ClipboardCheck, Clock, Wallet } from "lucide-react";
import { CountUp } from "@/components/motion-primitives";
import { landingImages } from "@/lib/landing-data";
import { useLandingStats } from "@/lib/landing-queries";
import { fcfa } from "@/lib/format";

export function ImpactSection() {
  const q = useLandingStats();
  const s = q.data;
  const metrics = s ? [
    { icon: Users, value: s.active_students, label: "Étudiants actifs" },
    { icon: ClipboardCheck, value: s.attended_sessions, label: "Participations validées" },
    { icon: Clock, value: s.hours_worked, label: "Heures validées" },
  ] : [];
  return <section id="impact" className="relative isolate scroll-mt-24 overflow-hidden bg-[#0a2540] py-20 text-white sm:py-32">
    <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
      <div><div className="landing-eyebrow text-amber-200">Notre impact</div>
        <h2 className="mt-5 font-display text-3xl font-bold sm:text-4xl lg:text-5xl">Les résultats du programme.</h2>
        <p className="mt-5 max-w-lg text-lg text-white/75">Indicateurs cumulés à partir des participations et paiements enregistrés.</p>
        {s ? <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-white/15">
          {metrics.map(({ icon: Icon, value, label }) => <div key={label} className="bg-[#102e49] p-5"><Icon className="size-5 text-amber-200" /><dt className="mt-3 text-sm text-white/75">{label}</dt><dd className="mt-1 text-3xl font-bold">{Number.isInteger(value) ? <CountUp value={value} /> : value.toLocaleString("fr-FR")}</dd></div>)}
          <div className="bg-[#102e49] p-5"><Wallet className="size-5 text-amber-200" /><dt className="mt-3 text-sm text-white/75">Versé aux étudiants</dt><dd className="mt-1 text-xl font-bold">{fcfa(s.student_payments)}</dd></div>
        </dl> : <p className="mt-6 text-white/75">{q.isError ? "Indicateurs momentanément indisponibles." : "Indicateurs en attente de données."}</p>}
      </div>
      <div className="relative min-h-[320px] overflow-hidden rounded-[2rem] ring-1 ring-white/20 lg:min-h-[480px]">
        <img src={landingImages.litter} alt="Illustration de l’entretien du campus" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      </div>
    </div>
  </section>;
}


