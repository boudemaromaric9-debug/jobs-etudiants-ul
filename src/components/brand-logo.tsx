import { cn } from "@/lib/utils";
function BrandLogo({ className }: { className?: string }) {
  return <div className={cn("flex items-center gap-3", className)}>
    <div className="relative grid size-10 place-items-center overflow-hidden rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/25">
      <svg viewBox="0 0 32 32" className="size-6" fill="none" aria-hidden="true">
        <path d="M16 6 3 12l13 6 13-6-13-6Z" fill="currentColor" />
        <path d="M8 15v5c0 2 3.6 4 8 4s8-2 8-4v-5l-8 3.7L8 15Z" fill="currentColor" opacity=".7" />
        <path d="M27 12.5v7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
    <div className="leading-none">
      <p className="font-display text-[15px] font-extrabold tracking-tight">JOBS ÉTUDIANTS</p>
      <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Université de Lomé</p>
    </div>
  </div>;
}
export { BrandLogo };
