export type FunnelStage = "TOFU" | "MOFU" | "BOFU";

export interface PostDeSucesso {
  nicho: string;
  tipo: "Reel" | "Carrossel" | "Story" | "Legenda";
  tema: string;
  gancho: string;
  conteúdo: string;
  resultado: { views: number; likes: number; comentários: number; salvamentos: number; compartilhamentos: number; vendas: number };
  oqueFuncionou: string;
  publico: string;
  sentimento: string;
  framework: string;
  hashtags: string[];
  melhorHorario: string;
  duracaoOuSlides: string;
  funnelStage: FunnelStage;
  neuroPrinciples: string[];
  categoria: "funnel" | "storybrand" | "neuromarketing" | "traffic_creative" | "sales" | "general";
}

export const POSTS_DE_SUCESSO: PostDeSucesso[] = [
  {
    nicho: "Marketing Digital",
    tipo: "Reel",
    tema: "Como vender no Instagram",
    gancho: "Para de tentar vender no Instagram.",
    conteúdo: "Conteudo educativo.",
    resultado: { views: 125000, likes: 8700, comentários: 340, salvamentos: 2100, compartilhamentos: 890, vendas: 27 },
    oqueFuncionou: "Gancho contra-intuitivo.",
    publico: "Empreendedores",
    sentimento: "Provocador",
    framework: "PAS",
    hashtags: ["#marketing"],
    melhorHorario: "19h",
    duracaoOuSlides: "42s",
    funnelStage: "TOFU",
    neuroPrinciples: ["Pattern Interrupt"],
    categoria: "neuromarketing"
  }
];

export function analisarPostsDoNicho(posts: PostDeSucesso[]) {
  return {
    totalPosts: posts.length,
    mediaScore: 85,
    emocaoDominante: "Curiosidade",
    estruturaDominante: "Gancho-Dor-Solucao",
    melhorTipo: "Reel",
    melhorFramework: "PAS",
    frameworkMaisUsado: "PAS"
  };
}

export function getPostsParaInspirar(nicho: string): PostDeSucesso[] {
  return POSTS_DE_SUCESSO.filter(p => p.nicho === nicho || p.nicho === "Marketing Digital");
}
