-- Columns used by the existing administration form.
ALTER TABLE public.activities
  ADD COLUMN IF NOT EXISTS type_remuneration text DEFAULT 'fixe',
  ADD COLUMN IF NOT EXISTS montant_par_etudiant numeric,
  ADD COLUMN IF NOT EXISTS montant_par_heure numeric,
  ADD COLUMN IF NOT EXISTS split_etudiant numeric DEFAULT 0.75;
-- Public landing data contains aggregates and published editorial content only.
CREATE TABLE public.landing_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind text NOT NULL CHECK (kind IN ('faq', 'testimonial')),
  title text NOT NULL CHECK (length(trim(title)) > 0),
  body text NOT NULL CHECK (length(trim(body)) > 0),
  published boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.landing_content ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Read published landing content" ON public.landing_content
  FOR SELECT TO anon, authenticated USING (published);
CREATE POLICY "Admins manage landing content" ON public.landing_content
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
GRANT SELECT ON public.landing_content TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.landing_content TO authenticated;

CREATE OR REPLACE FUNCTION public.landing_open_activities()
RETURNS TABLE (id uuid, titre text, description text, type text, date_activite date,
  heure_debut time, heure_fin time, lieu text, max_participants integer,
  places_restantes bigint, remuneration numeric, type_remuneration text,
  montant_par_etudiant numeric, montant_par_heure numeric)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT a.id, a.titre, a.description, a.type::text, a.date_activite,
    a.heure_debut, a.heure_fin, a.lieu, a.max_participants,
    greatest(0, a.max_participants - count(r.id))::bigint,
    a.remuneration::numeric, a.type_remuneration::text,
    a.montant_par_etudiant::numeric, a.montant_par_heure::numeric
  FROM public.activities a
  LEFT JOIN public.registrations r ON r.activity_id = a.id
    AND r.status IN ('registered', 'attended')
  WHERE a.status = 'open'
    AND (a.date_activite + a.heure_fin) >= (now() AT TIME ZONE 'Africa/Lome')
  GROUP BY a.id
  ORDER BY a.date_activite, a.heure_debut;
$$;
REVOKE ALL ON FUNCTION public.landing_open_activities() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.landing_open_activities() TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.landing_statistics()
RETURNS TABLE (active_students bigint, open_activities bigint, attended_sessions bigint,
  hours_worked numeric, student_payments numeric, weekly_activities bigint)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT
    (SELECT count(*) FROM public.profiles p
      WHERE p.status = 'active' AND EXISTS
        (SELECT 1 FROM public.user_roles ur WHERE ur.user_id = p.id AND ur.role = 'student')),
    (SELECT count(*) FROM public.activities a WHERE a.status = 'open'
      AND (a.date_activite + a.heure_fin) >= (now() AT TIME ZONE 'Africa/Lome')),
    (SELECT count(*) FROM public.registrations WHERE status = 'attended'),
    (SELECT coalesce(sum(heures_effectuees), 0)::numeric FROM public.registrations WHERE status = 'attended'),
    (SELECT coalesce(sum(montant_etudiant), 0)::numeric FROM public.payments WHERE status = 'paid'),
    (SELECT count(*) FROM public.activities a WHERE a.status IN ('open', 'closed', 'completed')
      AND a.date_activite >= date_trunc('week', now() AT TIME ZONE 'Africa/Lome')::date
      AND a.date_activite < date_trunc('week', now() AT TIME ZONE 'Africa/Lome')::date + 7);
$$;
REVOKE ALL ON FUNCTION public.landing_statistics() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.landing_statistics() TO anon, authenticated;


