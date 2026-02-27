import {
  getNichoData,
  NichoData,
  FRAMEWORKS_COPY,
  FrameworkTemplate,
  PRINCIPIOS_CIALDINI,
  ALGORITMO_INSTAGRAM,
} from "./knowledge-base";
import {
  analisarPostsDoNicho,
  getPostsParaInspirar,
  AnalisePost,
  PostDeSucesso,
} from "./posts-database";
import { UserProfile } from "./content-engine";
import { selecionarConhecimentoRelevante } from "./marketing-intelligence";

export interface StoryBrandElement {
  character: string;
  villain: string;
  guide: string;
  plan: string[];
  ctaType: "direto" | "transitorio";
  failureConsequences: string[];
  successVision: string[];
}

export interface BuyerPsychologyStage {
  stage: "unaware" | "problem_aware" | "solution_aware" | "product_aware" | "most_aware";
  label: string;
  description: string;
  contentStrategy: string;
  copyApproach: string;
  ctaIntensity: "suave" | "moderado" | "forte";
}

export interface EmotionalSellingPoint {
  dimension: string;
  description: string;
  applicationInCopy: string;
  triggers: string[];
}

export interface FunnelStageStrategy {
  stage: "TOFU" | "MOFU" | "BOFU";
  label: string;
  objective: string;
  contentTypes: string[];
  neuroPrinciples: string[];
  kpis: string[];
  copyTone: string;
}

export interface TrafficIntegrationStrategy {
  organicRole: string;
  paidRole: string;
  retargetingPsychology: string;
  frequencyGuidelines: string;
  synergyTactics: string[];
}

export interface StrategicContext {
  profile: UserProfile;
  nichoData: NichoData;
  analiseNicho: AnalisePost;
  postsReferencia: PostDeSucesso[];
  anguloMarketing: MarketingAngle;
  frameworkIdeal: FrameworkTemplate;
  doresAlinhadas: string[];
  desejosAlinhados: string[];
  objecoesChave: string[];
  tomCalibrado: TomCalibrado;
  ticketCategoria: "baixo" | "medio" | "alto" | "premium";
  fasePublico: "frio" | "morno" | "quente";
  gatilhoPrincipal: string;
  principioCialdini: string;
  storyBrand: StoryBrandElement;
  buyerStage: BuyerPsychologyStage;
  emotionalSelling: EmotionalSellingPoint[];
  funnelStrategy: FunnelStageStrategy;
  trafficIntegration: TrafficIntegrationStrategy;
  marketingIntelligence: string;
}

export interface MarketingAngle {
  nome: string;
  descricao: string;
  abordagem: string;
  gatilhos: string[];
}

export interface TomCalibrado {
  intensidade: "suave" | "moderado" | "intenso";
  formalidade: "informal" | "semiformal" | "formal";
  emocaoDominante: string;
  estiloDeFala: string;
}

const ANGULOS_POR_OBJETIVO: Record<string, MarketingAngle[]> = {
  "Aumentar vendas": [
    {
      nome: "Dor → Transformacao",
      descricao: "Ativa a dor emocional e mostra a transformacao possivel com o produto",
      abordagem: "Comece pelo problema real do publico, intensifique com consequencias e apresente o produto como ponte",
      gatilhos: ["escassez", "prova_social", "urgência"],
    },
  ],
  "Construir autoridade": [
    {
      nome: "Especialista Pratico",
      descricao: "Demonstra expertise atraves de conteudo profundo e aplicavel",
      abordagem: "Entregue frameworks, metodos e insights que so um especialista real teria. Mostre, nao diga.",
      gatilhos: ["autoridade", "reciprocidade", "novidade"],
    },
  ],
};

const BUYER_PSYCHOLOGY_STAGES: BuyerPsychologyStage[] = [
  {
    stage: "unaware",
    label: "Inconsciente",
    description: "O publico nao sabe que tem um problema.",
    contentStrategy: "Conteudo de pattern interrupt.",
    copyApproach: "Lidere com curiosidade.",
    ctaIntensity: "suave",
  },
];

export function buildStrategicContext(profile: UserProfile): StrategicContext {
  const nichoData = getNichoData(profile.nicho);
  const postsReferencia = getPostsParaInspirar(profile.nicho);
  const analiseNicho = analisarPostsDoNicho(postsReferencia);
  
  const ticketCategoria = "medio";
  const fasePublico = "morno";
  const anguloMarketing = ANGULOS_POR_OBJETIVO["Aumentar vendas"][0];
  const frameworkIdeal = FRAMEWORKS_COPY[0];
  
  const context: StrategicContext = {
    profile,
    nichoData,
    analiseNicho,
    postsReferencia,
    anguloMarketing,
    frameworkIdeal,
    doresAlinhadas: nichoData.dores.slice(0, 3),
    desejosAlinhados: nichoData.desejos.slice(0, 3),
    objecoesChave: nichoData.objeções.slice(0, 3),
    tomCalibrado: { intensidade: "moderado", formalidade: "semiformal", emocaoDominante: "confianca", estiloDeFala: "Direto" },
    ticketCategoria,
    fasePublico,
    gatilhoPrincipal: "autoridade",
    principioCialdini: PRINCIPIOS_CIALDINI.autoridade,
    storyBrand: {
      character: "Cliente",
      villain: "Inercia",
      guide: "Lumora",
      plan: ["Passo 1", "Passo 2", "Passo 3"],
      ctaType: "direto",
      failureConsequences: ["Ficar parado"],
      successVision: ["Crescer"],
    },
    buyerStage: BUYER_PSYCHOLOGY_STAGES[0],
    emotionalSelling: [],
    funnelStrategy: {
      stage: "TOFU",
      label: "Topo",
      objective: "Atrair",
      contentTypes: ["Reel"],
      neuroPrinciples: ["Dopamina"],
      kpis: ["Alcance"],
      copyTone: "Leve",
    },
    trafficIntegration: {
      organicRole: "Base",
      paidRole: "Escala",
      retargetingPsychology: "Lembrete",
      frequencyGuidelines: "1-3x",
      synergyTactics: ["Pixel"],
    },
    marketingIntelligence: selecionarConhecimentoRelevante(profile.objetivo, profile.nicho, "geral"),
  };

  return context;
}
