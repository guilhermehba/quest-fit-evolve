import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Brain, Dumbbell, Flame, Heart, Sparkles, Swords, Trophy, Watch, Zap } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FitQuest AI — Transforme seu treino em uma jornada épica" },
      { name: "description", content: "Plataforma SaaS de fitness gamificado para alunos e personal trainers. XP, missões, conquistas e IA que acompanha cada evolução." },
      { property: "og:title", content: "FitQuest AI — Fitness em modo RPG" },
      { property: "og:description", content: "Treine, evolua, desbloqueie conquistas. A plataforma fitness gamificada com IA e wearables." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <Stats />
      <Features />
      <ForTrainers />
      <Pricing />
      <CTA />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-primary shadow-glow">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-display text-lg font-bold">FitQuest <span className="text-primary-glow">AI</span></span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          <a href="#features" className="hover:text-foreground">Recursos</a>
          <a href="#trainers" className="hover:text-foreground">Para profissionais</a>
          <a href="#pricing" className="hover:text-foreground">Planos</a>
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/auth" className="hidden text-sm font-medium text-muted-foreground hover:text-foreground sm:block">Entrar</Link>
          <Link to="/app" className="rounded-xl bg-gradient-primary px-4 py-2 font-display text-sm font-semibold text-primary-foreground shadow-glow">
            Começar
          </Link>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-hero pb-24 pt-16 sm:pt-24">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: "var(--gradient-primary)" }} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-glow">
            <Sparkles className="h-3 w-3" /> Fitness em modo RPG · com IA
          </div>
          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Treine. Evolua. <br />
            <span className="bg-gradient-primary bg-clip-text text-transparent">Vire o herói do seu corpo.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-balance text-base text-muted-foreground sm:text-lg">
            FitQuest transforma cada treino, copo de água e noite de sono em XP. Personal trainers acompanham
            tudo em tempo real, com alertas inteligentes e IA que prevê o que vem pela frente.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/app" className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-6 py-3 font-display font-semibold text-primary-foreground shadow-glow">
              Começar grátis <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/trainer" className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/40 px-6 py-3 font-display font-semibold backdrop-blur hover:bg-secondary/70">
              Sou personal trainer
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto mt-16 grid max-w-5xl gap-4 sm:grid-cols-3"
        >
          <FloatCard icon={<Zap className="h-4 w-4" />} title="Nível 14" sub="Guerreiro do Ferro" tone="primary" />
          <FloatCard icon={<Flame className="h-4 w-4" />} title="23 dias" sub="Streak ativo" tone="streak" />
          <FloatCard icon={<Trophy className="h-4 w-4" />} title="+1.240 XP" sub="Esta semana" tone="xp" />
        </motion.div>
      </div>
    </section>
  );
}

function FloatCard({ icon, title, sub, tone }: { icon: React.ReactNode; title: string; sub: string; tone: "primary" | "streak" | "xp" }) {
  const toneClass = { primary: "border-primary/40 text-primary-glow", streak: "border-streak/40 text-streak", xp: "border-xp/40 text-xp" };
  return (
    <div className="rounded-2xl border border-border bg-gradient-card p-4 backdrop-blur">
      <div className={`mb-2 inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest ${toneClass[tone]}`}>
        {icon} {sub}
      </div>
      <div className="font-display text-2xl font-bold">{title}</div>
    </div>
  );
}

function Stats() {
  const items = [
    { n: "+82%", l: "engajamento" },
    { n: "3.4×", l: "retenção mensal" },
    { n: "12k+", l: "missões / dia" },
    { n: "98%", l: "satisfação" },
  ];
  return (
    <section className="border-y border-border/40 bg-card/30">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-6 py-10 sm:grid-cols-4">
        {items.map((i) => (
          <div key={i.l} className="text-center">
            <div className="font-display text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent sm:text-4xl">{i.n}</div>
            <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{i.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Features() {
  const items = [
    { icon: Swords, title: "Missões diárias", desc: "Treinos, água, passos e sono viram quests com XP e recompensas." },
    { icon: Trophy, title: "Conquistas raras", desc: "Distintivos, molduras e títulos por mérito — nada de pay-to-win." },
    { icon: Brain, title: "IA preditiva", desc: "Antecipa abandono, projeta peso e sugere ajustes no plano." },
    { icon: Watch, title: "Wearables", desc: "Sincroniza com Apple Health, Google Fit, Garmin e Fitbit." },
    { icon: Dumbbell, title: "Treinos do coach", desc: "Biblioteca de exercícios + planilhas inteligentes." },
    { icon: Heart, title: "Saúde 360°", desc: "Peso, medidas, alimentação, sono e frequência cardíaca em um só lugar." },
  ];
  return (
    <section id="features" className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <div className="mb-12 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary-glow">A plataforma</p>
        <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Tudo o que move um atleta — em formato de jogo.</h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((f) => (
          <div key={f.title} className="group rounded-2xl border border-border bg-card p-6 transition hover:border-primary/40 hover:bg-gradient-card">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-primary shadow-glow">
              <f.icon className="h-5 w-5 text-primary-foreground" />
            </div>
            <h3 className="font-display text-lg font-bold">{f.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ForTrainers() {
  return (
    <section id="trainers" className="relative overflow-hidden border-y border-border/40 bg-card/30 py-24">
      <div className="absolute right-0 top-0 h-80 w-80 rounded-full opacity-20 blur-3xl" style={{ background: "var(--gradient-primary)" }} />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Para profissionais</p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Um painel que pensa como um co-treinador.</h2>
          <p className="mt-4 text-muted-foreground">
            Acompanhe todos os alunos remotamente. Receba alertas quando alguém pula treinos, dorme mal ou
            perde rendimento — antes que vire desistência.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            {[
              "Dashboard com adesão, evolução e alertas em tempo real",
              "IA prevê risco de abandono e sugere intervenções",
              "Biblioteca de treinos com criação rápida",
              "Mensagens e relatórios automáticos por aluno",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-xp" />
                {t}
              </li>
            ))}
          </ul>
          <Link to="/trainer" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-5 py-2.5 font-display font-semibold text-primary-foreground shadow-glow">
            Ver painel demo <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="rounded-3xl border border-border bg-gradient-card p-6 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="font-display text-lg font-bold">6 alunos</div>
              <div className="text-xs text-muted-foreground">3 com alertas ativos</div>
            </div>
            <div className="rounded-md bg-xp/15 px-2 py-1 font-display text-sm font-bold text-xp">85% adesão</div>
          </div>
          <div className="space-y-2">
            {[
              { n: "Pedro Alves", t: "Ausente há 5 dias", c: "text-danger bg-danger/10 border-danger/40" },
              { n: "Rafael Lima", t: "Sono médio 5.2h", c: "text-streak bg-streak/10 border-streak/40" },
              { n: "Camila Reis", t: "Rendimento -14%", c: "text-streak bg-streak/10 border-streak/40" },
            ].map((a) => (
              <div key={a.n} className={`rounded-xl border p-3 ${a.c}`}>
                <div className="font-display text-sm font-semibold text-foreground">{a.n}</div>
                <div className="text-xs">{a.t}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const plans = [
    { name: "Free", price: "R$ 0", tag: "Para começar", features: ["Missões diárias", "Conquistas básicas", "1 dispositivo wearable"], cta: "Começar grátis", highlight: false },
    { name: "Personal", price: "R$ 29", tag: "Mais popular", features: ["Tudo do Free", "Missões ilimitadas", "IA insights semanais", "Wearables ilimitados"], cta: "Assinar Personal", highlight: true },
    { name: "Pro Trainer", price: "R$ 89", tag: "Para profissionais", features: ["Até 30 alunos", "Alertas inteligentes", "Relatórios automáticos", "Suporte prioritário"], cta: "Quero o Pro", highlight: false },
  ];
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <div className="mb-12 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary-glow">Planos</p>
        <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Escolha sua jornada.</h2>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`relative rounded-3xl border p-6 ${p.highlight ? "border-primary/50 bg-gradient-card shadow-glow" : "border-border bg-card"}`}
          >
            {p.highlight && (
              <span className="absolute -top-3 left-6 rounded-full bg-gradient-primary px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest text-primary-foreground">
                {p.tag}
              </span>
            )}
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{p.name}</div>
            <div className="mt-2 font-display text-4xl font-bold">{p.price}<span className="text-base font-normal text-muted-foreground">/mês</span></div>
            <ul className="mt-5 space-y-2.5 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-xp" />{f}</li>
              ))}
            </ul>
            <button className={`mt-6 w-full rounded-xl py-2.5 font-display text-sm font-semibold ${p.highlight ? "bg-gradient-primary text-primary-foreground shadow-glow" : "border border-border bg-secondary/40 hover:bg-secondary/70"}`}>
              {p.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative overflow-hidden border-t border-border/40 py-20">
      <div className="absolute inset-0 bg-gradient-hero opacity-80" />
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="font-display text-3xl font-bold text-balance sm:text-5xl">
          Sua próxima evolução começa hoje.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Junte-se a milhares de atletas e profissionais usando FitQuest AI para transformar consistência em conquistas reais.
        </p>
        <Link to="/app" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-6 py-3 font-display font-semibold text-primary-foreground shadow-glow">
          Criar minha conta <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/40 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-xs text-muted-foreground sm:flex-row sm:px-6">
        <div>© 2026 FitQuest AI · Todos os direitos reservados</div>
        <div className="flex gap-5">
          <a href="#" className="hover:text-foreground">Termos</a>
          <a href="#" className="hover:text-foreground">Privacidade</a>
          <a href="#" className="hover:text-foreground">Contato</a>
        </div>
      </div>
    </footer>
  );
}
