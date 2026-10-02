ALTER TABLE public.user_missions
  ADD CONSTRAINT user_missions_user_template_unique UNIQUE (user_id, template_id);

CREATE OR REPLACE FUNCTION public.provision_default_missions(_user_id UUID)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.user_missions (
    user_id,
    template_id,
    title,
    description,
    xp_reward,
    type,
    category,
    progress,
    goal,
    due_at
  )
  SELECT
    _user_id,
    mt.id,
    mt.title,
    mt.description,
    mt.xp_reward,
    mt.type,
    mt.category,
    0,
    mt.goal,
    CASE
      WHEN mt.type = 'daily' THEN date_trunc('day', now()) + interval '1 day'
      WHEN mt.type = 'weekly' THEN date_trunc('week', now()) + interval '1 week'
      ELSE NULL
    END
  FROM public.mission_templates mt
  WHERE mt.active = true
  ON CONFLICT (user_id, template_id) DO NOTHING;
END;
$$;

REVOKE ALL ON FUNCTION public.provision_default_missions(UUID) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.provision_default_missions(UUID) TO service_role;

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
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

  PERFORM public.provision_default_missions(NEW.id);
  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.handle_new_user() TO service_role;

INSERT INTO public.user_missions (
  user_id,
  template_id,
  title,
  description,
  xp_reward,
  type,
  category,
  progress,
  goal,
  due_at
)
SELECT
  p.id,
  mt.id,
  mt.title,
  mt.description,
  mt.xp_reward,
  mt.type,
  mt.category,
  0,
  mt.goal,
  CASE
    WHEN mt.type = 'daily' THEN date_trunc('day', now()) + interval '1 day'
    WHEN mt.type = 'weekly' THEN date_trunc('week', now()) + interval '1 week'
    ELSE NULL
  END
FROM public.profiles p
CROSS JOIN public.mission_templates mt
WHERE mt.active = true
ON CONFLICT (user_id, template_id) DO NOTHING;