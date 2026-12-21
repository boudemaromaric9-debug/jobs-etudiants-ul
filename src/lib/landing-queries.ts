import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase-config";

export type PublicActivity = {
  id: string; titre: string; description: string | null; type: string;
  date_activite: string; heure_debut: string; heure_fin: string; lieu: string;
  max_participants: number; places_restantes: number; remuneration: number;
  type_remuneration: string | null; montant_par_etudiant: number | null; montant_par_heure: number | null;
};
export type LandingStats = {
  active_students: number; open_activities: number; attended_sessions: number;
  hours_worked: number; student_payments: number; weekly_activities: number;
};
export type LandingContent = {
  id: string; kind: "faq" | "testimonial"; title: string; body: string;
  published: boolean; sort_order: number;
};
export function usePublicActivities() {
  return useQuery({
    queryKey: ["landing-activities"], enabled: isSupabaseConfigured, staleTime: 60_000, refetchInterval: 60_000,
    queryFn: async () => {
      const { data, error } = await supabase.rpc("landing_open_activities" as never);
      if (error) throw error;
      return (data ?? []) as unknown as PublicActivity[];
    },
  });
}
export function useLandingStats() {
  return useQuery({
    queryKey: ["landing-statistics"], enabled: isSupabaseConfigured, staleTime: 60_000, refetchInterval: 60_000,
    queryFn: async () => {
      const { data, error } = await supabase.rpc("landing_statistics" as never);
      if (error) throw error;
      return ((data ?? []) as unknown as LandingStats[])[0] ?? null;
    },
  });
}
export function useLandingContent(kind: LandingContent["kind"]) {
  return useQuery({
    queryKey: ["landing-content", kind], enabled: isSupabaseConfigured,
    queryFn: async () => {
      const { data, error } = await supabase.from("landing_content" as never)
        .select("*").eq("published", true).eq("kind", kind).order("sort_order");
      if (error) throw error;
      return (data ?? []) as unknown as LandingContent[];
    },
  });
}


