import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { MapPin, Image as ImageIcon, Film, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase-config";

type GalleryPreview = {
  id: string;
  titre: string;
  media_type: "image" | "video";
  url: string;
  activities: { lieu: string } | null;
  signedUrl: string | null;
};

export function GallerySection() {
  const gallery = useQuery({
    queryKey: ["landing-gallery"],
    enabled: isSupabaseConfigured,
    staleTime: 45 * 60 * 1000,
    queryFn: async () => {
      const { data, error } = await supabase.from("gallery_items" as any)
        .select("id,titre,media_type,url,activities(lieu)")
        .order("created_at", { ascending: false }).limit(5);
      if (error) throw error;
      const items = (data ?? []) as unknown as Omit<GalleryPreview, "signedUrl">[];
      return Promise.all(items.map(async (item): Promise<GalleryPreview> => {
        const { data: signed } = await supabase.storage.from("gallery").createSignedUrl(item.url, 3600);
        return { ...item, signedUrl: signed?.signedUrl ?? null };
      }));
    },
  });

  return (
    <section id="galerie" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-2xl">
            <div className="landing-eyebrow">Galerie</div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl">Le campus, transformé par ses étudiants.</h2>
            <p className="mt-4 text-muted-foreground">Chaque mission laisse une trace visible. Découvrez quelques moments forts du programme.</p>
          </div>
          <Button asChild variant="outline"><Link to="/galerie">Voir la galerie <ArrowRight className="ml-2 size-4" /></Link></Button>
        </div>
        {!isSupabaseConfigured && <p className="mt-10 text-muted-foreground">La galerie sera disponible après configuration des données.</p>}
        {isSupabaseConfigured && gallery.isLoading && <p className="mt-10 text-sm text-muted-foreground">Chargement de la galerie…</p>}
        {gallery.isError && <p className="mt-10 text-sm text-muted-foreground">La galerie est momentanément indisponible.</p>}
        {gallery.isSuccess && gallery.data.length === 0 && <p className="mt-10 text-muted-foreground">Aucun média publié pour le moment.</p>}
        {!!gallery.data?.length && (
          <div className="mt-10 grid auto-rows-[220px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.data.map((item, index) => (
              <article key={item.id} className={`group relative overflow-hidden rounded-3xl border border-border bg-muted ${index === 0 ? "sm:col-span-2 sm:row-span-2" : ""}`}>
                {item.signedUrl && item.media_type === "image" ? (
                  <img src={item.signedUrl} alt={item.titre} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105" />
                ) : item.signedUrl && item.media_type === "video" ? (
                  <video src={item.signedUrl} controls preload="metadata" className="h-full w-full object-contain" />
                ) : (
                  <div className="grid h-full place-items-center text-muted-foreground">
                    {item.media_type === "video" ? <Film className="size-8" /> : <ImageIcon className="size-8" />}
                  </div>
                )}
                {item.media_type === "image" && <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />}
                <div className={item.media_type === "image" ? "pointer-events-none absolute inset-x-0 bottom-0 p-5 text-white" : "absolute left-3 top-3 rounded-lg bg-background/90 px-2 py-1 text-foreground"}>
                  <h3 className="font-display text-lg font-bold">{item.titre}</h3>
                  {item.activities?.lieu && <p className="mt-1 flex items-center gap-1.5 text-sm"><MapPin className="size-3.5" />{item.activities.lieu}</p>}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}






