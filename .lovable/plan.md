
# FitQuest AI — Plano de Arquitetura e MVP

Plataforma SaaS de fitness gamificado (estilo RPG) para alunos e personal trainers. O escopo que você descreveu é enorme (equivalente a 6–12 meses de produto). Vou entregar em **fases**, começando por um **MVP navegável e bonito** já com a fundação correta para escalar.

> Observação de stack: o template Lovable usa **TanStack Start + React + Vite + Tailwind v4 + Shadcn**, não Next.js. Funcionalmente equivalente (SSR, file-based routing, server functions, TS, Zod, RHF, Framer Motion). Backend = **Lovable Cloud** (Postgres + Auth + Storage + Realtime + Edge Functions) — mesma base do Supabase pedido. Confirmo isso antes de seguir caso prefira outra coisa.

---

## Fase 1 — MVP visual + fundação (esta entrega)

Foco: experiência do **Aluno** completa visualmente + estrutura para Personal, com dados mock realistas. Sem backend ainda — Cloud entra na Fase 2 assim que o design estiver aprovado.

### Rotas
```
/                     Landing premium (hero, features, pricing, CTA)
/app                  Dashboard do aluno (HUD RPG: nível, XP, streak, missões do dia)
/app/missions         Missões diárias / semanais / personalizadas
/app/workouts         Treino do dia + biblioteca
/app/progress         Métricas corporais, água, sono, passos (gráficos)
/app/achievements     Conquistas + avatar + inventário (molduras, títulos)
/app/leaderboard      Ranking
/trainer              Dashboard do personal (lista de alunos, alertas)
/trainer/students/:id Ficha do aluno
/auth                 Login/Signup (visual, sem backend ainda)
```

### Design System
- Tema escuro premium + light mode, tokens `oklch` em `src/styles.css`
- Paleta: roxo elétrico + ciano + verde XP + dourado conquista (vou propor variações)
- Tipografia display + sans (não Inter padrão)
- Variantes de Button: `hero`, `xp`, `quest`, `ghost-glow`
- Componentes RPG próprios: `XPBar`, `LevelBadge`, `StreakFlame`, `MissionCard`, `AchievementTile`, `AvatarFrame`, `StatRing`
- Framer Motion: micro-animações (XP subindo, missão completa, level-up burst)

### Componentes-chave entregues
HUD do herói, anel de XP animado, cards de missão com check + ganho de XP, gráficos (Recharts) de peso/sono/passos, grid de conquistas com estados locked/unlocked, avatar com moldura dinâmica, alertas inteligentes (mock) no painel do trainer.

---

## Fase 2 — Backend (Lovable Cloud)

Schema completo com RLS, papéis (`student`, `trainer`, `admin`) via tabela `user_roles` + função `has_role`.

Tabelas: `profiles, user_roles, students, trainers, trainer_student_links, workouts, workout_exercises, exercises, mission_templates, user_missions, achievements, user_achievements, xp_logs, body_metrics, nutrition_logs, water_logs, step_logs, sleep_logs, heart_rate_logs, wearable_integrations, notifications, avatars, inventory_items, user_inventory`.

XP/level/streak calculados via Edge Functions + triggers, idempotentes.

## Fase 3 — Integrações & IA
Adapters de wearables (Google Fit/Apple Health/Garmin/Fitbit) atrás de interface única. IA em 3 ondas (análise → predição → assistente) via Lovable AI Gateway.

## Fase 4 — Monetização & Mobile
Stripe (Free/Personal/Pro/Academia), cupons, afiliados. PWA → empacotamento Expo.

## Fase 5 — QA & Analytics
Vitest + Playwright, painel admin com DAU/MAU/retenção/conversão.

---

## Detalhes técnicos
- **Stack real**: TanStack Start, React 19, TS strict, Tailwind v4, Shadcn, Framer Motion, Recharts, RHF + Zod
- **Routing**: file-based em `src/routes/`, layout `_authenticated` na Fase 2
- **Estado**: TanStack Query (já no template)
- **Acessibilidade**: foco visível, contraste AA, prefers-reduced-motion respeitado
- **Performance**: code-split por rota (automático), imagens otimizadas
- **SEO**: `head()` único por rota, sitemap, robots

---

## O que pretendo entregar agora (1ª iteração)
1. Design system FitQuest (tokens, variantes, fontes)
2. Landing `/` premium
3. `/app` dashboard do aluno com HUD RPG completo e dados mock
4. `/app/missions`, `/app/achievements`, `/app/progress` funcionais visualmente
5. `/trainer` dashboard com lista de alunos mock + alertas
6. `/auth` visual

Próximas iterações adicionam Cloud + restante das telas + IA + pagamentos.

**Posso seguir com a Fase 1 nesses moldes?** Se quiser, antes eu te mostro 2–3 direções visuais (paletas + vibe) para você escolher.
