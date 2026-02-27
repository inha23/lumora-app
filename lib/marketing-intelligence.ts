import {
  NEUROMARKETING,
  STORYBRAND,
  COPYWRITING_MASTERS,
  PERSUASAO_AVANCADA,
  INTELIGENCIA_EMOCIONAL_VENDAS,
  TRAFEGO_PAGO,
} from "./marketing-intelligence";

export const FUNIS_DE_VENDAS = {
  RussellBrunson: {
    nome: "Russell Brunson — Escada de Valor",
    descrição: "Leve o cliente de um produto de entrada para um de alto valor gradualmente.",
    etapas: ["Isca Digital", "Produto de Entrada", "Oferta Principal", "Back-end / High Ticket"],
  },
};

export const BRANDING_AVANCADO = {
  SimonSinek: {
    nome: "Simon Sinek — Circulo Dourado",
    descrição: "Comece pelo PORQUÊ (Why), depois COMO (How), depois O QUÊ (What).",
  },
};

export function selecionarConhecimentoRelevante(
  objetivo: string,
  nicho: string,
  tipoConteudo: string,
): string {
  let knowledge = "";

  // Neuromarketing is always relevant
  knowledge += `\nNEUROMARKETING:\n- ${NEUROMARKETING.principios.sistemaLimbico.descrição}\n- ${NEUROMARKETING.principios.aversaoPerda.descrição}\n- ${NEUROMARKETING.viesesCognitivos.efeitoEnquadramento}`;

  // StoryBrand for strategy and sales
  if (tipoConteudo === "estrategia" || objetivo === "Aumentar vendas" || objetivo === "Lancar produto") {
    knowledge += `\nSTORYBRAND:\n- ${STORYBRAND.descrição}\n- Foco: ${STORYBRAND.framework.personagem.descrição}. ${STORYBRAND.framework.guia.descrição}`;
  }

  // Copywriting awareness levels
  knowledge += `\nNIVEIS DE CONSCIENCIA (Eugene Schwartz):\n- Foco em: ${COPYWRITING_MASTERS.eugeneSchwartz.niveis[1].nome} ate ${COPYWRITING_MASTERS.eugeneSchwartz.niveis[3].nome}`;

  // Persuasion
  knowledge += `\nGATILHOS (Cialdini):\n- Prova Social: ${PERSUASAO_AVANCADA.cialdini7.principios.provaSocial.descrição}\n- Autoridade: ${PERSUASAO_AVANCADA.cialdini7.principios.autoridade.descrição}`;

  // Traffic
  if (tipoConteudo.includes("traffic") || objetivo === "Gerar leads") {
    knowledge += `\nTRAFEGO PAGO (Meta Ads):\n- ${TRAFEGO_PAGO.metaAds.copywriting.diretrizes.join(", ")}`;
  }

  // Funnels
  if (tipoConteudo.includes("funil") || objetivo === "Lancar produto") {
    knowledge += `\nFUNIS:\n- ${FUNIS_DE_VENDAS.RussellBrunson.descrição}`;
  }

  return knowledge;
}
