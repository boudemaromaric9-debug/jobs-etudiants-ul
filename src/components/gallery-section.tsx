import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase-config";
import { landingImages } from "@/lib/landing-data";

type GalleryPreview = { id: string; titre: string; media_type: "image" | "video"; url: string; signedUrl: string | null };
const sampleGallery = [
  { id: "campus-planting", titre: "Plantation sur le campus", url: landingImages.planting },
  { id: "campus-amphi", titre: "Préparation des amphithéâtres", url: landingImages.amphi },
  { id: "campus-garden", titre: "Entretien des espaces verts", url: landingImages.garden },
  { id: "campus-clean", titre: "Collecte et tri sur le campus", url: landingImages.litter },
];

export function GallerySection() {
  const gallery = useQuery({
    queryKey: ["landing-gallery"],
    enabled: isSupabaseConfigured,
    staleTime: 45 * 60 * 1000,
    queryFn: async () => {
      const { data, error } = await supabase.from("gallery_items" as any).select("id,titre,media_type,url").order("created_at", { ascending: false }).limit(5);
      if (error) throw error;
      const items = (data ?? []) as unknown as Omit<GalleryPreview, "signedUrl">[];
      return Promise.all(items.map(async item => {
        const { data: signed } = await supabase.storage.from("gallery").createSignedUrl(item.url, 3600);
        return { ...item, signedUrl: signed?.signedUrl ?? null };
      }));
    },
  });
  const published = (gallery.data ?? []).filter(item => item.signedUrl);

  return <section id="galerie" className="scroll-mt-24 py-20 sm:py-28">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">Le campus, transformé par ses étudiants.</h2>
          <p className="mt-4 text-muted-foreground">Des espaces entretenus et des moments de vie au cœur de l’Université de Lomé.</p>
        </div>
        <Button asChild variant="outline"><Link to="/galerie">Voir la galerie <ArrowRight className="ml-2 size-4" /></Link></Button>
      </div>
      {gallery.isLoading && gallery.fetchStatus === "fetching" && <p className="mt-6 text-sm text-muted-foreground">Chargement des photos…</p>}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {published.length ? published.map(item => <figure key={item.id} className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
          {item.media_type === "video" ? <video src={item.signedUrl!} controls preload="metadata" className="aspect-[4/3] w-full object-cover" /> : <img src={item.signedUrl!} alt={item.titre} loading="lazy" className="aspect-[4/3] w-full object-cover" />}
          <figcaption className="px-4 py-3 text-sm font-medium">{item.titre}</figcaption>
        </figure>) : sampleGallery.map(item => <figure key={item.id} className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
          <img src={item.url} alt={item.titre} loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="px-4 py-3 text-sm font-medium">{item.titre}</figcaption>
        </figure>)}
      </div>
    </div>
  </section>;
}
