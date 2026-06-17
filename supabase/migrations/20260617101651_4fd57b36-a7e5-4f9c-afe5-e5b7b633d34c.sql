
-- Trigger-only functions: nobody needs EXECUTE besides trigger context
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.update_updated_at_column() FROM PUBLIC, anon, authenticated;

-- Helpers used inside RLS policies: only authenticated needs to call them implicitly via policy eval;
-- anon should not be able to invoke them as RPC.
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.is_trainer_of(uuid, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_trainer_of(uuid, uuid) TO authenticated;

-- award_xp is called from server functions on behalf of authenticated users
REVOKE EXECUTE ON FUNCTION public.award_xp(uuid, integer, text, uuid) FROM PUBLIC, anon;
