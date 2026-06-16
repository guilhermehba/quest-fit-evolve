// Mock data for FitQuest AI MVP
export const hero = {
  name: "Lucas Andrade",
  handle: "@lucas.fit",
  class: "Guerreiro do Ferro",
  level: 14,
  xp: 1240,
  xpToNext: 1800,
  streak: 23,
  rank: 47,
  totalXp: 18420,
  weeklyXp: 2340,
  weeklyGoal: 3000,
};

export const xpToLevel = (level: number) => Math.round(100 * Math.pow(1.45, level - 1));

export type Mission = {
  id: string;
  title: string;
  description: string;
  xp: number;
  type: "daily" | "weekly" | "custom";
  category: "treino" | "agua" | "passos" | "sono" | "nutricao";
  progress: number;
  goal: number;
  done?: boolean;
};

export const missions: Mission[] = [
  { id: "m1", title: "Treino de peito e tríceps", description: "Sessão completa programada pelo seu coach", xp: 180, type: "daily", category: "treino", progress: 1, goal: 1, done: true },
  { id: "m2", title: "Beber 3L de água", description: "Hidratação ao longo do dia", xp: 60, type: "daily", category: "agua", progress: 2.1, goal: 3 },
  { id: "m3", title: "10.000 passos", description: "Mantenha-se ativo durante o dia", xp: 80, type: "daily", category: "passos", progress: 7820, goal: 10000 },
  { id: "m4", title: "8h de sono", description: "Recuperação muscular começa no descanso", xp: 50, type: "daily", category: "sono", progress: 7.2, goal: 8 },
  { id: "m5", title: "5 treinos esta semana", description: "Consistência é o ouro real", xp: 400, type: "weekly", category: "treino", progress: 3, goal: 5 },
  { id: "m6", title: "Adesão alimentar 90%", description: "Cumprir o plano da sua nutricionista", xp: 320, type: "weekly", category: "nutricao", progress: 0.78, goal: 0.9 },
  { id: "m7", title: "Desafio do coach: 100 burpees", description: "Missão personalizada de Coach Marina", xp: 250, type: "custom", category: "treino", progress: 60, goal: 100 },
];

export type Achievement = {
  id: string; title: string; description: string; icon: string;
  unlocked: boolean; rarity: "common" | "rare" | "epic" | "legendary"; date?: string;
};

export const achievements: Achievement[] = [
  { id: "a1", title: "Primeiro Passo", description: "Complete seu primeiro treino", icon: "🥇", unlocked: true, rarity: "common", date: "12 set" },
  { id: "a2", title: "Semana Perfeita", description: "7 dias consecutivos de missões", icon: "🔥", unlocked: true, rarity: "rare", date: "28 set" },
  { id: "a3", title: "Mestre da Hidratação", description: "30 dias atingindo meta de água", icon: "💧", unlocked: true, rarity: "rare", date: "5 out" },
  { id: "a4", title: "Guerreiro de Ferro", description: "100 treinos completados", icon: "⚔️", unlocked: false, rarity: "epic" },
  { id: "a5", title: "Maratonista", description: "100 km caminhados/corridos", icon: "🏃", unlocked: true, rarity: "epic", date: "10 out" },
  { id: "a6", title: "Transformação", description: "Atingir meta de composição corporal", icon: "💎", unlocked: false, rarity: "legendary" },
  { id: "a7", title: "Lenda do Sono", description: "60 noites de sono adequado", icon: "🌙", unlocked: false, rarity: "epic" },
  { id: "a8", title: "Imparável", description: "30 dias de streak", icon: "👑", unlocked: false, rarity: "legendary" },
];

export const weightSeries = [
  { day: "Sem 1", peso: 84.2, meta: 80 },
  { day: "Sem 2", peso: 83.6, meta: 80 },
  { day: "Sem 3", peso: 83.1, meta: 80 },
  { day: "Sem 4", peso: 82.7, meta: 80 },
  { day: "Sem 5", peso: 82.0, meta: 80 },
  { day: "Sem 6", peso: 81.4, meta: 80 },
  { day: "Sem 7", peso: 80.9, meta: 80 },
  { day: "Sem 8", peso: 80.5, meta: 80 },
];

export const sleepSeries = [
  { day: "Seg", horas: 7.2 }, { day: "Ter", horas: 6.8 }, { day: "Qua", horas: 8.1 },
  { day: "Qui", horas: 7.5 }, { day: "Sex", horas: 6.4 }, { day: "Sáb", horas: 8.6 }, { day: "Dom", horas: 7.9 },
];

export const stepsSeries = [
  { day: "Seg", passos: 8200 }, { day: "Ter", passos: 11400 }, { day: "Qua", passos: 6500 },
  { day: "Qui", passos: 12100 }, { day: "Sex", passos: 9300 }, { day: "Sáb", passos: 14800 }, { day: "Dom", passos: 7820 },
];

export const workoutToday = {
  name: "Peito & Tríceps — Hipertrofia",
  duration: "55 min",
  exercises: [
    { name: "Supino Reto", sets: 4, reps: "8-10", load: "70kg", rest: "90s" },
    { name: "Supino Inclinado Halteres", sets: 4, reps: "10", load: "26kg", rest: "75s" },
    { name: "Crucifixo Polia", sets: 3, reps: "12", load: "18kg", rest: "60s" },
    { name: "Tríceps Pulley Corda", sets: 4, reps: "12", load: "30kg", rest: "60s" },
    { name: "Tríceps Francês", sets: 3, reps: "10-12", load: "22kg", rest: "60s" },
    { name: "Mergulho Assistido", sets: 3, reps: "AMRAP", load: "BW", rest: "90s" },
  ],
};

export const leaderboard = [
  { rank: 1, name: "Marina Costa", level: 28, xp: 38420, avatar: "🦁", streak: 64 },
  { rank: 2, name: "Rafael Lima", level: 26, xp: 35100, avatar: "🐺", streak: 41 },
  { rank: 3, name: "Júlia Santos", level: 25, xp: 33980, avatar: "🦅", streak: 38 },
  { rank: 4, name: "Pedro Alves", level: 22, xp: 28710, avatar: "🐻", streak: 19 },
  { rank: 5, name: "Camila Reis", level: 21, xp: 27500, avatar: "🦊", streak: 27 },
  { rank: 47, name: "Lucas Andrade (você)", level: 14, xp: 18420, avatar: "⚡", streak: 23, isYou: true },
];

export const students = [
  { id: "s1", name: "Marina Costa", goal: "Hipertrofia", level: 28, adesao: 96, streak: 64, alert: null, lastWorkout: "Hoje" },
  { id: "s2", name: "Rafael Lima", goal: "Emagrecimento", level: 26, adesao: 88, streak: 41, alert: "sleep", lastWorkout: "Hoje" },
  { id: "s3", name: "Júlia Santos", goal: "Corrida 10k", level: 25, adesao: 92, streak: 38, alert: null, lastWorkout: "Ontem" },
  { id: "s4", name: "Pedro Alves", goal: "Funcional", level: 22, adesao: 71, streak: 0, alert: "absent", lastWorkout: "5 dias" },
  { id: "s5", name: "Camila Reis", goal: "Reabilitação", level: 21, adesao: 84, streak: 27, alert: "performance", lastWorkout: "Hoje" },
  { id: "s6", name: "Lucas Andrade", goal: "Hipertrofia", level: 14, adesao: 79, streak: 23, alert: null, lastWorkout: "Hoje" },
];

export const trainerAlerts = [
  { id: "al1", student: "Pedro Alves", type: "absent", message: "Ausente há 5 dias", severity: "high" },
  { id: "al2", student: "Rafael Lima", type: "sleep", message: "Sono médio 5.2h (3 dias)", severity: "medium" },
  { id: "al3", student: "Camila Reis", type: "performance", message: "Rendimento caiu 14% esta semana", severity: "medium" },
  { id: "al4", student: "Lucas Andrade", type: "nutrition", message: "Adesão alimentar abaixo de 80%", severity: "low" },
];
