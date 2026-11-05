-- ============================================================================
-- LYNX ACADEMY (EHS LYNX AFRIK) — MIGRATION 0002 : ROW LEVEL SECURITY (RLS)
-- ============================================================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE instructors ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE course_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE chapters ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE quizzes ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE webinars ENABLE ROW LEVEL SECURITY;
ALTER TABLE webinar_registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE library_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE news_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Fonction utilitaire vérifiant si l'utilisateur courant est administrateur
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE auth_user_id = auth.uid() AND role = 'admin' AND is_active = TRUE
  );
$$ LANGUAGE sql SECURITY DEFINER;

-- 1. PROFILES : chacun voit son profil, l'admin voit tout
CREATE POLICY "profiles_select_self_or_admin" ON profiles
  FOR SELECT USING (auth_user_id = auth.uid() OR public.is_admin());

CREATE POLICY "profiles_update_self_or_admin" ON profiles
  FOR UPDATE USING (auth_user_id = auth.uid() OR public.is_admin());

-- 2. CATALOGUE PUBLIC : lecture publique des formations et sessions publiées
CREATE POLICY "courses_public_read" ON courses
  FOR SELECT USING (status = 'published' OR public.is_admin());

CREATE POLICY "courses_admin_write" ON courses
  FOR ALL USING (public.is_admin());

CREATE POLICY "sessions_public_read" ON course_sessions
  FOR SELECT USING (TRUE);

CREATE POLICY "chapters_public_outline_read" ON chapters
  FOR SELECT USING (is_published = TRUE OR public.is_admin());

-- 3. LEÇONS PROTÉGÉES : uniquement en aperçu (is_preview) ou si inscrit actif (status = 'active') ou admin/formateur
CREATE POLICY "lessons_authorized_read" ON lessons
  FOR SELECT USING (
    is_preview = TRUE
    OR public.is_admin()
    OR EXISTS (
      SELECT 1 FROM enrollments e
      JOIN profiles p ON p.id = e.user_id
      WHERE p.auth_user_id = auth.uid()
        AND e.course_id = lessons.course_id
        AND e.status IN ('active', 'completed')
    )
  );

-- 4. COMMANDES, PAIEMENTS & INSCRIPTIONS : strictement propriétaires ou admin
CREATE POLICY "orders_owner_or_admin" ON orders
  FOR SELECT USING (
    public.is_admin()
    OR EXISTS (SELECT 1 FROM profiles p WHERE p.id = orders.user_id AND p.auth_user_id = auth.uid())
  );

CREATE POLICY "payments_owner_or_admin" ON payments
  FOR SELECT USING (
    public.is_admin()
    OR EXISTS (SELECT 1 FROM profiles p WHERE p.id = payments.user_id AND p.auth_user_id = auth.uid())
  );

CREATE POLICY "enrollments_owner_or_admin" ON enrollments
  FOR SELECT USING (
    public.is_admin()
    OR EXISTS (SELECT 1 FROM profiles p WHERE p.id = enrollments.user_id AND p.auth_user_id = auth.uid())
  );

-- 5. BIBLIOTHÈQUE : contrôle selon access_level
CREATE POLICY "library_public_or_authorized" ON library_resources
  FOR SELECT USING (
    access_level = 'public'
    OR (access_level = 'authenticated' AND auth.uid() IS NOT NULL)
    OR public.is_admin()
  );

-- 6. AUDIT LOGS : lecture réservée exclusivement aux administrateurs
CREATE POLICY "audit_logs_admin_only" ON audit_logs
  FOR SELECT USING (public.is_admin());
