
-- ============================================================
-- ENUMS
-- ============================================================
CREATE TYPE public.app_role AS ENUM ('student', 'trainer', 'admin');
CREATE TYPE public.mission_type AS ENUM ('daily', 'weekly', 'custom');
CREATE TYPE public.mission_category AS ENUM ('treino', 'agua', 'passos', 'sono', 'nutricao', 'mindfulness');
CREATE TYPE public.achievement_rarity AS ENUM ('common', 'rare', 'epic', 'legendary');
CREATE TYPE public.link_status AS ENUM ('pending', 'active', 'paused', 'ended');

-- ============================================================
-- UTILITY FUNCTION: updated_at trigger
-- ============================================================
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- ============================================================
-- PROFILES
-- ============================================================
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL,
  handle TEXT UNIQUE,
  avatar_emoji TEXT NOT NULL DEFAULT '⚡',
  hero_class TEXT NOT NULL DEFAULT 'Aventureiro',
  total_xp INTEGER NOT NULL DEFAULT 0,
  level INTEGER NOT NULL DEFAULT 1,
  current_streak INTEGER NOT NULL DEFAULT 0,
  longest_streak INTEGER NOT NULL DEFAULT 0,
  last_active_date DATE,
  weekly_goal_xp INTEGER NOT NULL DEFAULT 3000,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- ============================================================
-- USER ROLES (separate table — never in profiles)
-- ============================================================
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- has_role: security definer, avoids RLS recursion
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role public.app_role)
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

-- ============================================================
-- TRAINER ↔ STUDENT LINK
-- ============================================================
CREATE TABLE public.trainer_student_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trainer_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  status public.link_status NOT NULL DEFAULT 'active',
  goal TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (trainer_id, student_id)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.trainer_student_links TO authenticated;
GRANT ALL ON public.trainer_student_links TO service_role;
ALTER TABLE public.trainer_student_links ENABLE ROW LEVEL SECURITY;

-- helper: is_trainer_of (security definer to avoid recursion)
CREATE OR REPLACE FUNCTION public.is_trainer_of(_trainer UUID, _student UUID)
RETURNS BOOLEAN LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.trainer_student_links
    WHERE trainer_id = _trainer AND student_id = _student AND status = 'active'
  )
$$;

-- ============================================================
-- EXERCISE LIBRARY (global, read-only for users)
-- ============================================================
CREATE TABLE public.exercises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  muscle_group TEXT,
  equipment TEXT,
  instructions TEXT,
  video_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.exercises TO authenticated;
GRANT ALL ON public.exercises TO service_role;
ALTER TABLE public.exercises ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- WORKOUTS
-- ============================================================
CREATE TABLE public.workouts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  assigned_to UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  duration_min INTEGER,
  scheduled_for DATE,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.workouts TO authenticated;
GRANT ALL ON public.workouts TO service_role;
ALTER TABLE public.workouts ENABLE ROW LEVEL SECURITY;
CREATE TRIGGER workouts_updated_at BEFORE UPDATE ON public.workouts
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TABLE public.workout_exercises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workout_id UUID NOT NULL REFERENCES public.workouts(id) ON DELETE CASCADE,
  exercise_id UUID REFERENCES public.exercises(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  sets INTEGER NOT NULL DEFAULT 3,
  reps TEXT NOT NULL DEFAULT '10',
  load TEXT,
  rest_seconds INTEGER NOT NULL DEFAULT 60,
  position INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.workout_exercises TO authenticated;
GRANT ALL ON public.workout_exercises TO service_role;
ALTER TABLE public.workout_exercises ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- MISSION TEMPLATES + USER MISSIONS
-- ============================================================
CREATE TABLE public.mission_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  xp_reward INTEGER NOT NULL DEFAULT 50,
  type public.mission_type NOT NULL,
  category public.mission_category NOT NULL,
  goal NUMERIC NOT NULL DEFAULT 1,
  unit TEXT,
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.mission_templates TO authenticated;
GRANT ALL ON public.mission_templates TO service_role;
ALTER TABLE public.mission_templates ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.user_missions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  template_id UUID REFERENCES public.mission_templates(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  description TEXT,
  xp_reward INTEGER NOT NULL DEFAULT 50,
  type public.mission_type NOT NULL,
  category public.mission_category NOT NULL,
  progress NUMERIC NOT NULL DEFAULT 0,
  goal NUMERIC NOT NULL DEFAULT 1,
  completed_at TIMESTAMPTZ,
  due_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.user_missions TO authenticated;
GRANT ALL ON public.user_missions TO service_role;
ALTER TABLE public.user_missions ENABLE ROW LEVEL SECURITY;
CREATE INDEX idx_user_missions_user ON public.user_missions(user_id, completed_at);

-- ============================================================
-- ACHIEVEMENTS
-- ============================================================
CREATE TABLE public.achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT NOT NULL DEFAULT '🏆',
  rarity public.achievement_rarity NOT NULL DEFAULT 'common',
  xp_reward INTEGER NOT NULL DEFAULT 100,
  criteria JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.achievements TO authenticated;
GRANT ALL ON public.achievements TO service_role;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.user_achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  achievement_id UUID NOT NULL REFERENCES public.achievements(id) ON DELETE CASCADE,
  unlocked_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, achievement_id)
);
GRANT SELECT, INSERT ON public.user_achievements TO authenticated;
GRANT ALL ON public.user_achievements TO service_role;
ALTER TABLE public.user_achievements ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- XP LOGS + AWARD FUNCTION
-- ============================================================
CREATE TABLE public.xp_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  amount INTEGER NOT NULL,
  source TEXT NOT NULL,
  source_id UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, source, source_id)
);
GRANT SELECT, INSERT ON public.xp_logs TO authenticated;
GRANT ALL ON public.xp_logs TO service_role;
ALTER TABLE public.xp_logs ENABLE ROW LEVEL SECURITY;

-- Idempotent XP awarding: relies on UNIQUE(user_id, source, source_id)
CREATE OR REPLACE FUNCTION public.award_xp(
  _user_id UUID, _amount INTEGER, _source TEXT, _source_id UUID
) RETURNS INTEGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  _inserted BOOLEAN := false;
  _new_total INTEGER;
  _new_level INTEGER;
  _today DATE := (now() AT TIME ZONE 'UTC')::date;
  _last DATE;
  _streak INTEGER;
BEGIN
  INSERT INTO public.xp_logs(user_id, amount, source, source_id)
  VALUES (_user_id, _amount, _source, _source_id)
  ON CONFLICT (user_id, source, source_id) DO NOTHING;
  GET DIAGNOSTICS _inserted = ROW_COUNT;
  IF _inserted = 0 THEN
    SELECT total_xp INTO _new_total FROM public.profiles WHERE id = _user_id;
    RETURN COALESCE(_new_total, 0);
  END IF;

  -- Level formula: each level needs round(100 * 1.45^(level-1)) cumulative-ish; simple: level = floor(sqrt(total_xp/50))+1
  UPDATE public.profiles
  SET total_xp = total_xp + _amount,
      level = GREATEST(1, FLOOR(SQRT((total_xp + _amount) / 50.0))::int + 1)
  WHERE id = _user_id
  RETURNING total_xp, level, last_active_date, current_streak INTO _new_total, _new_level, _last, _streak;

  -- Streak update
  IF _last IS NULL OR _last < _today THEN
    IF _last = _today - INTERVAL '1 day' THEN
      _streak := COALESCE(_streak, 0) + 1;
    ELSE
      _streak := 1;
    END IF;
    UPDATE public.profiles
    SET last_active_date = _today,
        current_streak = _streak,
        longest_streak = GREATEST(longest_streak, _streak)
    WHERE id = _user_id;
  END IF;

  RETURN _new_total;
END;
$$;
REVOKE ALL ON FUNCTION public.award_xp(UUID, INTEGER, TEXT, UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.award_xp(UUID, INTEGER, TEXT, UUID) TO authenticated, service_role;

-- ============================================================
-- HEALTH LOGS
-- ============================================================
CREATE TABLE public.body_metrics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  weight_kg NUMERIC(5,2),
  body_fat_pct NUMERIC(4,1),
  muscle_mass_kg NUMERIC(5,2),
  measured_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.body_metrics TO authenticated;
GRANT ALL ON public.body_metrics TO service_role;
ALTER TABLE public.body_metrics ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.water_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  amount_ml INTEGER NOT NULL,
  logged_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, DELETE ON public.water_logs TO authenticated;
GRANT ALL ON public.water_logs TO service_role;
ALTER TABLE public.water_logs ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.step_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  steps INTEGER NOT NULL,
  logged_for DATE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC')::date,
  source TEXT DEFAULT 'manual',
  UNIQUE (user_id, logged_for)
);
GRANT SELECT, INSERT, UPDATE ON public.step_logs TO authenticated;
GRANT ALL ON public.step_logs TO service_role;
ALTER TABLE public.step_logs ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.sleep_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  hours NUMERIC(3,1) NOT NULL,
  quality INTEGER,
  logged_for DATE NOT NULL DEFAULT (now() AT TIME ZONE 'UTC')::date,
  UNIQUE (user_id, logged_for)
);
GRANT SELECT, INSERT, UPDATE ON public.sleep_logs TO authenticated;
GRANT ALL ON public.sleep_logs TO service_role;
ALTER TABLE public.sleep_logs ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.nutrition_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  meal TEXT NOT NULL,
  calories INTEGER,
  protein_g NUMERIC(5,1),
  carbs_g NUMERIC(5,1),
  fat_g NUMERIC(5,1),
  logged_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.nutrition_logs TO authenticated;
GRANT ALL ON public.nutrition_logs TO service_role;
ALTER TABLE public.nutrition_logs ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.heart_rate_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  bpm INTEGER NOT NULL,
  context TEXT,
  logged_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT ON public.heart_rate_logs TO authenticated;
GRANT ALL ON public.heart_rate_logs TO service_role;
ALTER TABLE public.heart_rate_logs ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- WEARABLES + NOTIFICATIONS
-- ============================================================
CREATE TABLE public.wearable_integrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  provider TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  last_synced_at TIMESTAMPTZ,
  metadata JSONB,
  UNIQUE (user_id, provider)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.wearable_integrations TO authenticated;
GRANT ALL ON public.wearable_integrations TO service_role;
ALTER TABLE public.wearable_integrations ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT,
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.notifications TO authenticated;
GRANT ALL ON public.notifications TO service_role;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- RLS POLICIES
-- ============================================================

-- profiles
CREATE POLICY "profiles_self_read" ON public.profiles FOR SELECT TO authenticated
  USING (id = auth.uid() OR public.is_trainer_of(auth.uid(), id) OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "profiles_self_update" ON public.profiles FOR UPDATE TO authenticated
  USING (id = auth.uid()) WITH CHECK (id = auth.uid());
CREATE POLICY "profiles_self_insert" ON public.profiles FOR INSERT TO authenticated
  WITH CHECK (id = auth.uid());

-- user_roles
CREATE POLICY "user_roles_self_read" ON public.user_roles FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));

-- trainer_student_links
CREATE POLICY "links_read" ON public.trainer_student_links FOR SELECT TO authenticated
  USING (trainer_id = auth.uid() OR student_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "links_trainer_write" ON public.trainer_student_links FOR INSERT TO authenticated
  WITH CHECK (trainer_id = auth.uid() AND public.has_role(auth.uid(), 'trainer'));
CREATE POLICY "links_trainer_update" ON public.trainer_student_links FOR UPDATE TO authenticated
  USING (trainer_id = auth.uid() OR student_id = auth.uid());
CREATE POLICY "links_trainer_delete" ON public.trainer_student_links FOR DELETE TO authenticated
  USING (trainer_id = auth.uid());

-- exercises (read-only catalog)
CREATE POLICY "exercises_read_all" ON public.exercises FOR SELECT TO authenticated USING (true);

-- workouts
CREATE POLICY "workouts_read" ON public.workouts FOR SELECT TO authenticated
  USING (owner_id = auth.uid() OR assigned_to = auth.uid()
         OR public.is_trainer_of(auth.uid(), assigned_to)
         OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "workouts_owner_write" ON public.workouts FOR INSERT TO authenticated
  WITH CHECK (owner_id = auth.uid());
CREATE POLICY "workouts_owner_update" ON public.workouts FOR UPDATE TO authenticated
  USING (owner_id = auth.uid() OR assigned_to = auth.uid());
CREATE POLICY "workouts_owner_delete" ON public.workouts FOR DELETE TO authenticated
  USING (owner_id = auth.uid());

-- workout_exercises
CREATE POLICY "wex_read" ON public.workout_exercises FOR SELECT TO authenticated
  USING (EXISTS (SELECT 1 FROM public.workouts w WHERE w.id = workout_id
    AND (w.owner_id = auth.uid() OR w.assigned_to = auth.uid()
         OR public.is_trainer_of(auth.uid(), w.assigned_to))));
CREATE POLICY "wex_write" ON public.workout_exercises FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.workouts w WHERE w.id = workout_id AND w.owner_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM public.workouts w WHERE w.id = workout_id AND w.owner_id = auth.uid()));

-- mission_templates (public read for authenticated, admin write)
CREATE POLICY "mt_read" ON public.mission_templates FOR SELECT TO authenticated USING (active = true OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "mt_admin_write" ON public.mission_templates FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- user_missions
CREATE POLICY "um_read" ON public.user_missions FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.is_trainer_of(auth.uid(), user_id) OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "um_owner_write" ON public.user_missions FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid() OR public.is_trainer_of(auth.uid(), user_id));
CREATE POLICY "um_owner_update" ON public.user_missions FOR UPDATE TO authenticated
  USING (user_id = auth.uid() OR public.is_trainer_of(auth.uid(), user_id));
CREATE POLICY "um_owner_delete" ON public.user_missions FOR DELETE TO authenticated
  USING (user_id = auth.uid());

-- achievements (public read)
CREATE POLICY "ach_read" ON public.achievements FOR SELECT TO authenticated USING (true);
CREATE POLICY "ach_admin_write" ON public.achievements FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- user_achievements
CREATE POLICY "ua_read" ON public.user_achievements FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.is_trainer_of(auth.uid(), user_id) OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "ua_owner_insert" ON public.user_achievements FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid());

-- xp_logs
CREATE POLICY "xp_read" ON public.xp_logs FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.is_trainer_of(auth.uid(), user_id) OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "xp_owner_insert" ON public.xp_logs FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid());

-- Generic owner+trainer read+self-write policy generator (repeated inline)
-- body_metrics
CREATE POLICY "bm_read" ON public.body_metrics FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.is_trainer_of(auth.uid(), user_id));
CREATE POLICY "bm_owner_all" ON public.body_metrics FOR ALL TO authenticated
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- water_logs
CREATE POLICY "wl_read" ON public.water_logs FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.is_trainer_of(auth.uid(), user_id));
CREATE POLICY "wl_owner_all" ON public.water_logs FOR ALL TO authenticated
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- step_logs
CREATE POLICY "sl_read" ON public.step_logs FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.is_trainer_of(auth.uid(), user_id));
CREATE POLICY "sl_owner_all" ON public.step_logs FOR ALL TO authenticated
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- sleep_logs
CREATE POLICY "slp_read" ON public.sleep_logs FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.is_trainer_of(auth.uid(), user_id));
CREATE POLICY "slp_owner_all" ON public.sleep_logs FOR ALL TO authenticated
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- nutrition_logs
CREATE POLICY "nl_read" ON public.nutrition_logs FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.is_trainer_of(auth.uid(), user_id));
CREATE POLICY "nl_owner_all" ON public.nutrition_logs FOR ALL TO authenticated
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- heart_rate_logs
CREATE POLICY "hr_read" ON public.heart_rate_logs FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.is_trainer_of(auth.uid(), user_id));
CREATE POLICY "hr_owner_all" ON public.heart_rate_logs FOR ALL TO authenticated
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- wearable_integrations
CREATE POLICY "wi_owner_all" ON public.wearable_integrations FOR ALL TO authenticated
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- notifications
CREATE POLICY "notif_owner_all" ON public.notifications FOR ALL TO authenticated
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- ============================================================
-- TRIGGER: new user → profile + role
-- ============================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name, avatar_emoji, hero_class)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'display_name', split_part(NEW.email, '@', 1), 'Aventureiro'),
    COALESCE(NEW.raw_user_meta_data->>'avatar_emoji', '⚡'),
    COALESCE(NEW.raw_user_meta_data->>'hero_class', 'Aventureiro')
  )
  ON CONFLICT (id) DO NOTHING;

  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, COALESCE((NEW.raw_user_meta_data->>'role')::public.app_role, 'student'))
  ON CONFLICT DO NOTHING;

  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================
-- SEEDS
-- ============================================================
INSERT INTO public.mission_templates (code, title, description, xp_reward, type, category, goal, unit) VALUES
  ('daily_water_3l', 'Beber 3L de água', 'Hidratação ao longo do dia', 60, 'daily', 'agua', 3, 'L'),
  ('daily_steps_10k', '10.000 passos', 'Mantenha-se ativo durante o dia', 80, 'daily', 'passos', 10000, 'passos'),
  ('daily_sleep_8h', '8h de sono', 'Recuperação muscular começa no descanso', 50, 'daily', 'sono', 8, 'h'),
  ('daily_workout', 'Treino do dia', 'Complete o treino programado', 180, 'daily', 'treino', 1, 'sessão'),
  ('weekly_5_workouts', '5 treinos esta semana', 'Consistência é o ouro real', 400, 'weekly', 'treino', 5, 'sessões'),
  ('weekly_nutrition_90', 'Adesão alimentar 90%', 'Cumprir o plano nutricional', 320, 'weekly', 'nutricao', 0.9, '%'),
  ('weekly_mindfulness', '3 sessões de respiração', 'Cuide da mente também', 120, 'weekly', 'mindfulness', 3, 'sessões');

INSERT INTO public.achievements (code, title, description, icon, rarity, xp_reward) VALUES
  ('first_step', 'Primeiro Passo', 'Complete seu primeiro treino', '🥇', 'common', 50),
  ('perfect_week', 'Semana Perfeita', '7 dias consecutivos de missões', '🔥', 'rare', 200),
  ('hydration_master', 'Mestre da Hidratação', '30 dias atingindo meta de água', '💧', 'rare', 200),
  ('iron_warrior', 'Guerreiro de Ferro', '100 treinos completados', '⚔️', 'epic', 500),
  ('marathoner', 'Maratonista', '100 km caminhados/corridos', '🏃', 'epic', 500),
  ('transformation', 'Transformação', 'Atingir meta de composição corporal', '💎', 'legendary', 1000),
  ('sleep_legend', 'Lenda do Sono', '60 noites de sono adequado', '🌙', 'epic', 500),
  ('unstoppable', 'Imparável', '30 dias de streak', '👑', 'legendary', 1000);
