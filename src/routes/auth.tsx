import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Entrar — FitQuest AI" }] }),
  component: AuthPage,
});

function AuthPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-hero p-6">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute left-1/2 top-1/3 h-[400px] w-[600px] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
           style={{ background: "var(--gradient-primary)" }} />

      <div className="relative w-full max-w-md">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary shadow-glow">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display text-xl font-bold">FitQuest <span className="text-primary-glow">AI</span></span>
        </Link>

        <div className="rounded-3xl border border-border bg-gradient-card p-8 backdrop-blur shadow-card">
          <h1 className="font-display text-2xl font-bold">Continue sua jornada</h1>
          <p className="mt-1 text-sm text-muted-foreground">Entre para acessar suas missões e XP.</p>

          <form className="mt-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">E-mail</label>
              <input type="email" placeholder="voce@email.com"
                className="h-11 w-full rounded-xl border border-border bg-background/60 px-3 text-sm outline-none placeholder:text-muted-foreground focus:border-primary/60" />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Senha</label>
              <input type="password" placeholder="••••••••"
                className="h-11 w-full rounded-xl border border-border bg-background/60 px-3 text-sm outline-none placeholder:text-muted-foreground focus:border-primary/60" />
            </div>
            <Link to="/app" className="block">
              <button type="button" className="h-11 w-full rounded-xl bg-gradient-primary font-display font-semibold text-primary-foreground shadow-glow">
                Entrar
              </button>
            </Link>
          </form>

          <div className="my-5 flex items-center gap-3 text-[10px] uppercase tracking-widest text-muted-foreground">
            <span className="h-px flex-1 bg-border" /> ou <span className="h-px flex-1 bg-border" />
          </div>

          <button className="h-11 w-full rounded-xl border border-border bg-background/40 font-medium hover:bg-background/70">
            Continuar com Google
          </button>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Não tem conta? <a href="#" className="font-semibold text-primary-glow hover:underline">Crie agora</a>
          </p>
        </div>
      </div>
    </div>
  );
}
