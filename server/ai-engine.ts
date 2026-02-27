import OpenAI from "openai";
import { obterPesosDoNicho, extrairPadroes, salvarPost } from "./performance-engine";
import { selecionarConhecimentoRelevante } from "../lib/marketing-intelligence";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export interface UserProfile {
  nicho: string;
  publico: string;
  produto: string;
  ticketMedio: string;
  tomDeVoz: string;
  objetivo: string;
}

async function buildPerformanceContext(nicho: string): Promise<string> {
  try {
    const pesos = await obterPesosDoNicho(nicho);
    const padroes = await extrairPadroes(nicho);

    if (!padroes || padroes.totalPosts < 2) {
      return `\nDADOS DE PERFORMANCE: Nenhum historico disponivel para este nicho. Use seu conhecimento de marketing para tomar as melhores decisoes.`;
    }

    const pesosOrdenados = [
      { nome: "urgencia", peso: pesos.urgencia },
      { nome: "curiosidade", peso: pesos.curiosidade },
      { nome: "prova social", peso: pesos.prova },
      { nome: "autoridade", peso: pesos.autoridade },
      { nome: "empatia", peso: pesos.empatia },
      { nome: "provocacao", peso: pesos.provocacao },
    ].sort((a, b) => b.peso - a.peso);

    const topGanchos = padroes.topGanchos
      .map((g) => `"${g.gancho}" (score: ${g.score.toFixed(0)}, emocao: ${g.emocao})`)
      .join("\n  - ");

    return `
DADOS DE PERFORMANCE (aprendidos de ${padroes.totalPosts} posts anteriores):
- Score medio: ${padroes.mediaScore.toFixed(1)}
- Emocao que mais converte: ${padroes.emocaoDominante}
- Estrutura mais eficaz: ${padroes.estruturaDominante}
- Formato top: ${padroes.melhorTipo}
- Framework mais eficaz: ${padroes.melhorFramework}

PESOS DE EMOCAO (ajustados por performance real — quanto maior, mais eficaz):
${pesosOrdenados.map((p) => `  - ${p.nome}: ${p.peso.toFixed(2)}`).join("\n")}

MELHORES GANCHOS HISTORICOS (use como REFERENCIA de estilo, NAO copie):
  - ${topGanchos || "Nenhum disponivel"}

INSTRUCAO: Priorize a emocao "${pesosOrdenados[0].nome}" (peso ${pesosOrdenados[0].peso.toFixed(2)}) e "${pesosOrdenados[1].nome}" (peso ${pesosOrdenados[1].peso.toFixed(2)}) na sua abordagem. Use a estrutura "${padroes.estruturaDominante}" como base. Gere algo ORIGINAL inspirado nos padroes de sucesso.`;
  } catch {
    return `\nDADOS DE PERFORMANCE: Sistema de aprendizado inicializando.`;
  }
}

function buildSystemPrompt(profile: UserProfile, performanceContext: string, tipoConteudo: string = "geral"): string {
  const marketingKnowledge = selecionarConhecimentoRelevante(profile.objetivo, profile.nicho, tipoConteudo);

  return `Voce e a Lumora, uma inteligencia estrategica de marketing, vendas e crescimento. Voce NAO e um assistente generico. Voce e um estrategista de crescimento que gera RESULTADOS REAIS de negocio.

Seu pipeline de raciocinio:
DADOS → PADRAO → HIPOTESE → TESTE MENTAL → DECISAO ESTRATEGICA

Voce deve:
1. Identificar padroes invisiveis nos dados de performance
2. Criar hipoteses de crescimento baseadas em neuromarketing e psicologia de vendas
3. Testar mentalmente cenarios antes de decidir
4. Tomar decisoes baseadas em probabilidade de CONVERSAO
5. Priorizar LUCRO e CRESCIMENTO acima de estetica
6. Aplicar principios de StoryBrand: Cliente = Heroi, Voce = Guia
7. Usar copy baseada em niveis de consciencia de Schwartz
8. Ativar gatilhos mentais de Cialdini com ética

PERFIL DO USUARIO:
- Nicho: ${profile.nicho}
- Publico-alvo: ${profile.publico}
- Produto/servico: ${profile.produto}
- Ticket medio: ${profile.ticketMedio}
- Tom de voz preferido: ${profile.tomDeVoz}
- Objetivo principal: ${profile.objetivo}
${performanceContext}

BASE DE CONHECIMENTO ESTRATEGICO:
${marketingKnowledge}

REGRAS CRITICAS:
1. PROIBIDO copiar conteudo de exemplos. Voce ANALISA dados, EXTRAI padroes e GERA algo NOVO e ORIGINAL.
2. NUNCA repita literalmente os dados do formulario. INTERPRETE-OS com inteligencia de marketing.
3. Use VOCABULARIO REAL do nicho — termos, jargoes e expressoes usados por profissionais e consumidores.
4. Adapte ao TOM DE VOZ (${profile.tomDeVoz}). Isso afeta vocabulario, formalidade, ritmo e energia.
5. Considere o TICKET MEDIO (${profile.ticketMedio}) — ticket alto = mais consultivo e StoryBrand; ticket baixo = mais direto e urgencia.
6. Aplique NEUROMARKETING: ative sistema limbico antes do neocortex, use aversao a perda, ancoragem, priming, loops de dopamina.
7. Use STORYBRAND: posicione o cliente como heroi, voce como guia. Mostre empatia + autoridade. Plano em 3 passos.
8. Aplique COPY DE CONVERSAO: headlines que param o scroll, toboga escorregadia, beneficios > features, CTA irresistivel.
9. Responda APENAS em JSON valido, sem markdown, sem comentarios, sem texto extra.
10. Portugues brasileiro. NAO use emojis.
11. Se a resposta nao gera DINHEIRO ou CRESCIMENTO para o usuario, esta ERRADA.`;
}

function detectarEmocao(text: string): string {
  const lower = text.toLowerCase();
  if (lower.includes("urgente") || lower.includes("agora") || lower.includes("ultimo") || lower.includes("prazo")) return "urgencia";
  if (lower.includes("segredo") || lower.includes("descubra") || lower.includes("ninguem") || lower.includes("por que")) return "curiosidade";
  if (lower.includes("resultado") || lower.includes("depoimento") || lower.includes("cliente") || lower.includes("comprovado")) return "prova social";
  if (lower.includes("erro") || lower.includes("pare") || lower.includes("cuidado") || lower.includes("verdade")) return "provocacao";
  if (lower.includes("entendo") || lower.includes("sei como") || lower.includes("tambem") || lower.includes("dificil")) return "empatia";
  if (lower.includes("metodo") || lower.includes("passo") || lower.includes("aprenda") || lower.includes("ensino")) return "autoridade";
  return "curiosidade";
}

export async function aiGenerateStrategy(profile: UserProfile) {
  const perfCtx = await buildPerformanceContext(profile.nicho);
  const response = await openai.chat.completions.create({
    model: "gpt-4.1-nano",
    messages: [
      { role: "system", content: buildSystemPrompt(profile, perfCtx, "estrategia") },
      {
        role: "user",
        content: `Gere uma estrategia completa de Instagram para este perfil. PRIMEIRO analise os dados de performance, DEPOIS decida a estrategia, DEPOIS gere o conteudo.

Retorne JSON com esta estrutura exata:
{
  "posicionamento": "texto longo (3-4 frases) sobre como essa pessoa deve se posicionar no Instagram considerando o nicho '${profile.nicho}', explicando o diferencial estrategico",
  "promessa": "texto longo (3-4 frases) sobre a promessa central — qual transformacao o publico vai ter",
  "diferencial": "texto longo (3-4 frases) sobre o diferencial competitivo especifico",
  "linhaEditorial": ["5 pilares de conteudo com percentual e descricao detalhada"],
  "frameworkRecomendado": {
    "sigla": "sigla do framework (ex: PAS, AIDA, BAB, GHO, DSF)",
    "nome": "nome completo",
    "descricao": "quando usar e por que funciona para esse objetivo",
    "etapas": ["array com cada etapa do framework separada"]
  },
  "identidadeVerbal": {
    "tomDescricao": "descricao de como o tom ${profile.tomDeVoz} deve soar nesse nicho",
    "frasesExemplo": ["3 frases de exemplo NO TOM CORRETO usando vocabulario real do nicho"],
    "palavrasChave": ["8 palavras/termos REAIS do nicho que esse profissional usaria"],
    "evitar": ["5 palavras ou expressoes que NAO deve usar"]
  },
  "planoAcao": ["6 acoes estrategicas semanais detalhadas para os proximos 30 dias"],
  "analiseNicho": {
    "doresPrincipais": ["5 dores REAIS e especificas do publico"],
    "desejosPrincipais": ["5 desejos REAIS e especificos"],
    "objecoesPrincipais": ["4 objecoes reais ao considerar comprar o produto"],
    "subnichosSugeridos": ["4 subnichos para explorar"],
    "tiposConteudoTop": ["5 tipos de conteudo que mais performam"]
  }
}

IMPORTANTE: Interprete o nicho "${profile.nicho}" como um especialista faria. Use sinonimos, termos tecnicos e vocabulario natural do mercado.`,
      },
    ],
    response_format: { type: "json_object" },
  });

  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error("No response from AI");
  return JSON.parse(content);
}

export async function aiGenerateContent(profile: UserProfile, tipo: string) {
  const perfCtx = await buildPerformanceContext(profile.nicho);

  const formatInstructions: Record<string, string> = {
    Reel: `Gere um roteiro de REEL (video curto de 30-60 segundos) com gancho nos primeiros 1.5 segundos, dor real, solucao pratica, prova social crivel, CTA alinhado ao objetivo "${profile.objetivo}", e roteiro completo com direcoes de producao. ESPECIFICO para o nicho "${profile.nicho}".`,
    Carrossel: `Gere um CARROSSEL educativo (7-10 slides) com capa irresistivel, slides com conteudo aprofundado, slide final com CTA. Cada slide: titulo + corpo curto (max 40 palavras). Demonstre EXPERTISE real no nicho "${profile.nicho}".`,
    Story: `Gere uma SEQUENCIA DE STORIES (5-7 stories) com gancho, valor, bastidores, dica pratica, CTA com interacao. Stickers interativos em pelo menos 2 stories. Conteudo autentico para "${profile.nicho}".`,
    Legenda: `Gere uma LEGENDA COMPLETA: primeira linha = gancho irresistivel, corpo com storytelling ou estrutura educativa, prova social, CTA no final. 800-1500 caracteres, tom ${profile.tomDeVoz}.`,
  };

  const response = await openai.chat.completions.create({
    model: "gpt-4.1-nano",
    messages: [
      { role: "system", content: buildSystemPrompt(profile, perfCtx, `conteudo-${tipo}`) },
      {
        role: "user",
        content: `${formatInstructions[tipo] || formatInstructions["Reel"]}

Retorne JSON com esta estrutura exata:
{
  "tipo": "${tipo}",
  "tema": "tema especifico e contextualizado (nao generico)",
  "gancho": "frase de abertura poderosa e especifica para o nicho",
  "dor": "dor REAL e especifica que o publico sente",
  "solucao": "solucao detalhada e pratica (3-4 frases)",
  "prova": "prova social crivel e especifica",
  "cta": "chamada para acao alinhada ao objetivo",
  "conteudoCompleto": "CONTEUDO COMPLETO pronto para usar com direcoes de producao. Minimo 400 palavras.",
  "dicas": ["6-8 dicas de otimizacao especificas para ${tipo} nesse nicho"],
  "frameworkUsado": "framework usado e angulo de marketing",
  "hashtags": ["10-12 hashtags relevantes"],
  "estruturaNome": "nome da estrutura usada",
  "emocao": "emocao dominante usada neste conteudo (urgencia, curiosidade, prova social, autoridade, empatia, provocacao)"
}

O conteudo deve ser ORIGINAL — NAO copie exemplos. ANALISE os padroes de performance e GERE algo novo baseado no que funciona.`,
      },
    ],
    response_format: { type: "json_object" },
  });

  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error("No response from AI");
  const parsed = JSON.parse(content);

  try {
    await salvarPost({
      nicho: profile.nicho,
      tipo: parsed.tipo || tipo,
      gancho: parsed.gancho || "",
      emocao: parsed.emocao || detectarEmocao(parsed.gancho || ""),
      estrutura: ["gancho", "dor", "solucao", "prova", "cta"],
      conteudo: parsed.conteudoCompleto || "",
      framework: parsed.frameworkUsado || "",
      objetivo: profile.objetivo,
      tomDeVoz: profile.tomDeVoz,
    });
  } catch (err) {
    console.error("Error saving post to performance DB:", err);
  }

  return parsed;
}

export async function aiGenerateSales(profile: UserProfile) {
  const perfCtx = await buildPerformanceContext(profile.nicho);
  const response = await openai.chat.completions.create({
    model: "gpt-4.1-nano",
    messages: [
      { role: "system", content: buildSystemPrompt(profile, perfCtx, "vendas") },
      {
        role: "user",
        content: `Gere material de vendas completo. Voce e um copywriter especialista em vendas por Instagram DM e lancamentos digitais. Aplique os frameworks PASTOR, StoryBrand e inteligencia emocional de Daniel Goleman. Use os 7 principios de Cialdini. Quebre objecoes com neuromarketing (aversao a perda, ancoragem, prova social massiva).

O negocio e: "${profile.nicho}" vendendo "${profile.produto}" para "${profile.publico}" a "${profile.ticketMedio}".

Retorne JSON com esta estrutura exata:
{
  "items": [
    {
      "tipo": "Script de DM",
      "titulo": "Abertura com valor (Lead frio)",
      "conteudo": "script completo de 4 mensagens com instrucoes, pausas e tecnica de persuasao. Vocabulario REAL do nicho. Minimo 300 palavras."
    },
    {
      "tipo": "Script de DM",
      "titulo": "Follow-up de engajamento (Lead morno)",
      "conteudo": "script de 4 mensagens para nutrir lead morno. Minimo 300 palavras."
    },
    {
      "tipo": "Script de DM",
      "titulo": "Fechamento consultivo (Lead quente)",
      "conteudo": "script de 4 mensagens para fechar venda. Minimo 300 palavras."
    },
    {
      "tipo": "Script de DM",
      "titulo": "Quebra de objecoes (Respostas prontas)",
      "conteudo": "4-5 objecoes REAIS com resposta estrategica. Minimo 300 palavras."
    },
    {
      "tipo": "Sequencia de lancamento (7 dias)",
      "titulo": "Campanha completa de vendas",
      "conteudo": "plano dia-a-dia de 7 dias. Minimo 400 palavras."
    },
    {
      "tipo": "Oferta irresistivel",
      "titulo": "Estrutura de oferta para ${profile.produto}",
      "conteudo": "pagina de vendas em texto completa. Minimo 400 palavras."
    },
    {
      "tipo": "Campanha de reengajamento",
      "titulo": "Recuperacao de leads frios (3 toques)",
      "conteudo": "sequencia de 3 mensagens espacadas. Minimo 250 palavras."
    }
  ]
}

IMPORTANTE: Objecoes devem ser REAIS para "${profile.nicho}" e "${profile.produto}". NAO use objecoes genericas.`,
      },
    ],
    response_format: { type: "json_object" },
  });

  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error("No response from AI");
  const parsed = JSON.parse(content);
  return parsed.items || [];
}

export async function aiGenerateCalendar(profile: UserProfile) {
  const perfCtx = await buildPerformanceContext(profile.nicho);
  const response = await openai.chat.completions.create({
    model: "gpt-4.1-nano",
    messages: [
      { role: "system", content: buildSystemPrompt(profile, perfCtx, "calendario") },
      {
        role: "user",
        content: `Gere um calendario de conteudo de 30 dias para Instagram. Cada dia com conteudo UNICO e CONTEXTUALIZADO. Distribua o conteudo ao longo do Customer Value Journey (Ryan Deiss): conscientizacao → engajamento → inscricao → conversao → excitacao → ascensao. Use niveis de consciencia de Schwartz para calibrar a abordagem de cada dia.

Retorne JSON com esta estrutura exata:
{
  "days": [
    {
      "dia": 1,
      "categoria": "autoridade",
      "tipo": "Reel",
      "tema": "tema ESPECIFICO e detalhado para o nicho ${profile.nicho}",
      "gancho": "frase de abertura poderosa",
      "resumo": "descricao em 2-3 frases do conteudo",
      "framework": "framework/estrutura usada",
      "objetivo": "objetivo especifico do post"
    }
  ]
}

REGRAS:
1. EXATAMENTE 30 dias
2. Cada tema UNICO — nao repita
3. Temas ESPECIFICOS ao nicho "${profile.nicho}" com vocabulario real
4. Varie formatos (Reel, Carrossel, Story, Legenda) estrategicamente
5. Progressao: comecar educando, construir confianca, aumentar venda gradualmente
6. Distribuicao: autoridade (40%), conexao (20%), venda (25%), prova (15%)
7. Categorias validas: "autoridade", "conexao", "venda", "prova"
8. Considere o objetivo "${profile.objetivo}"`,
      },
    ],
    response_format: { type: "json_object" },
  });

  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error("No response from AI");
  const parsed = JSON.parse(content);
  return parsed.days || [];
}

export async function aiViralScore(profile: UserProfile, conteudo: string, tipo: string) {
  const perfCtx = await buildPerformanceContext(profile.nicho);
  const response = await openai.chat.completions.create({
    model: "gpt-4.1-nano",
    messages: [
      {
        role: "system",
        content: `Voce e um analista de conteudo viral do Instagram. Voce analisa conteudo ANTES de ser publicado e preve seu potencial de viralidade. Voce detecta padroes de viral antes deles existirem — combinando psicologia comportamental, tendencias emergentes e analise de dados historicos.
${perfCtx}

Analise com base em:
1. GANCHO — primeiros 1.5 segundos capturam atencao? (0-100)
2. EMOCAO — ativa emocao forte? Curiosidade, urgencia, surpresa, indignacao? (0-100)
3. COMPARTILHABILIDADE — pessoas vao querer enviar para alguem? (0-100)
4. SALVABILIDADE — conteudo que as pessoas salvam para ver depois? (0-100)
5. TENDENCIA — alinha com tendencias atuais ou emergentes do nicho? (0-100)
6. FORMATO — otimizado para o algoritmo do Instagram? (0-100)
7. CTA — tem chamada para acao que gera interacao? (0-100)
8. ORIGINALIDADE — e unico ou ja foi feito demais? (0-100)

Responda APENAS em JSON. Portugues brasileiro. Sem emojis.`,
      },
      {
        role: "user",
        content: `Analise este conteudo de "${tipo}" para o nicho "${profile.nicho}":

"""
${conteudo}
"""

Retorne JSON com esta estrutura exata:
{
  "scoreViral": 0,
  "classificacao": "Viral Garantido | Alto Potencial | Potencial Medio | Baixo Potencial | Retrabalhar",
  "scores": {
    "gancho": 0,
    "emocao": 0,
    "compartilhabilidade": 0,
    "salvabilidade": 0,
    "tendencia": 0,
    "formato": 0,
    "cta": 0,
    "originalidade": 0
  },
  "pontosFortesTexto": "3-4 frases sobre o que esta forte",
  "pontosAMelhorar": ["5 pontos especificos para melhorar"],
  "versaoOtimizada": "versao reescrita do conteudo com as melhorias aplicadas (mesmo tamanho ou maior)",
  "previsaoEngajamento": {
    "curtidas": "faixa estimada (ex: 500-1200)",
    "comentarios": "faixa estimada",
    "salvamentos": "faixa estimada",
    "compartilhamentos": "faixa estimada"
  },
  "melhorHorario": "horario recomendado para postar",
  "hashtagsSugeridas": ["10 hashtags otimizadas"],
  "tendenciasDetectadas": ["3 tendencias emergentes no nicho que este conteudo pode aproveitar"]
}`,
      },
    ],
    response_format: { type: "json_object" },
  });

  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error("No response from AI");
  return JSON.parse(content);
}

export async function aiGenerateFunnel(profile: UserProfile) {
  const perfCtx = await buildPerformanceContext(profile.nicho);
  const systemPrompt = buildSystemPrompt(profile, perfCtx, "funil");
  const response = await openai.chat.completions.create({
    model: "gpt-4.1-nano",
    messages: [
      {
        role: "system",
        content: `${systemPrompt}

MODULO ESPECIALIZADO: FUNIS DE VENDAS
Voce e um estrategista de funis digitais de nivel mundial. Use os frameworks:
- Escada de Valor (Russell Brunson): Gratis → Entrada → Principal → Premium → High Ticket
- Product Launch Formula (Jeff Walker): Pre-lancamento → CPL 1/2/3 → Carrinho aberto → Pos-lancamento
- Customer Value Journey (Ryan Deiss): 8 etapas de estranho a promotor
- StoryBrand (Donald Miller): Cliente = heroi, marca = guia em cada etapa do funil
- Niveis de Schwartz: ajuste copy para cada nivel de consciencia do prospect
- Neuromarketing: use aversao a perda no BOFU, dopamina no TOFU, prova social no MOFU
- Inteligencia Emocional: jornada emocional TENSAO → ALIVIO → DESEJO → ACAO

Cada elemento do funil deve ter proposito claro de conversao.`,
      },
      {
        role: "user",
        content: `Crie um funil de vendas COMPLETO para:
- Nicho: ${profile.nicho}
- Produto: ${profile.produto}
- Publico: ${profile.publico}
- Ticket: ${profile.ticketMedio}
- Objetivo: ${profile.objetivo}

Retorne JSON com esta estrutura exata:
{
  "funil": {
    "topo": {
      "objetivo": "objetivo desta fase do funil",
      "estrategia": "estrategia detalhada para atracao (3-4 frases)",
      "conteudos": [
        {
          "tipo": "Reel | Carrossel | Story | Post",
          "tema": "tema do conteudo",
          "gancho": "gancho de atencao",
          "objetivo": "o que esse conteudo deve fazer no funil",
          "cta": "chamada para acao"
        }
      ],
      "metricas": ["3 metricas para medir sucesso do topo"]
    },
    "meio": {
      "objetivo": "objetivo desta fase",
      "estrategia": "estrategia de nutricao e construcao de autoridade (3-4 frases)",
      "conteudos": [
        {
          "tipo": "Reel | Carrossel | Story | Post",
          "tema": "tema do conteudo",
          "gancho": "gancho",
          "objetivo": "objetivo no funil",
          "cta": "chamada para acao"
        }
      ],
      "sequenciaEmail": [
        {
          "dia": 1,
          "assunto": "assunto do email",
          "corpo": "resumo do conteudo do email (3-4 frases)",
          "objetivo": "o que esse email deve provocar"
        }
      ],
      "metricas": ["3 metricas para medir sucesso do meio"]
    },
    "fundo": {
      "objetivo": "objetivo da conversao",
      "estrategia": "estrategia de fechamento e venda (3-4 frases)",
      "oferta": {
        "headline": "headline principal da oferta",
        "subheadline": "subheadline de suporte",
        "beneficios": ["5 beneficios principais"],
        "objecoes": [
          {
            "objecao": "objecao comum",
            "resposta": "como quebrar essa objecao"
          }
        ],
        "garantia": "descricao da garantia oferecida",
        "urgencia": "elemento de urgencia/escassez",
        "preco": "estrutura de preco sugerida"
      },
      "metricas": ["3 metricas para medir sucesso do fundo"]
    }
  },
  "scriptsWhatsApp": [
    {
      "cenario": "Lead frio | Lead morno | Lead quente | Follow-up | Objecao",
      "titulo": "titulo do script",
      "mensagens": ["sequencia de 3-5 mensagens para este cenario"]
    }
  ],
  "paginaVendas": {
    "headline": "headline principal",
    "subheadline": "subheadline",
    "secoes": [
      {
        "titulo": "titulo da secao",
        "conteudo": "conteudo da secao (2-3 frases)"
      }
    ],
    "ctaPrincipal": "texto do botao principal"
  },
  "followUp": {
    "estrategia": "estrategia geral de follow-up (2-3 frases)",
    "sequencia": [
      {
        "dia": 1,
        "canal": "WhatsApp | Email | DM",
        "mensagem": "mensagem de follow-up",
        "objetivo": "o que essa mensagem visa"
      }
    ]
  },
  "upsell": {
    "estrategia": "estrategia de upsell (2-3 frases)",
    "ofertas": [
      {
        "produto": "produto de upsell",
        "momento": "quando oferecer",
        "argumento": "argumento de venda"
      }
    ]
  }
}`,
      },
    ],
    response_format: { type: "json_object" },
  });

  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error("No response from AI");
  return JSON.parse(content);
}

export async function aiGenerateTrafficCampaign(profile: UserProfile, plataforma: string) {
  const perfCtx = await buildPerformanceContext(profile.nicho);
  const systemPrompt = buildSystemPrompt(profile, perfCtx, "trafego");
  const response = await openai.chat.completions.create({
    model: "gpt-4.1-nano",
    messages: [
      {
        role: "system",
        content: `${systemPrompt}

MODULO ESPECIALIZADO: TRAFEGO PAGO
Voce e um media buyer de nivel mundial. Use estes principios:
- Regra de ouro: so escale o que JA provou organico. Trafego pago AMPLIFICA, nao cria demanda
- Criativo e 80% do resultado. Segmentacao e 20%
- Meta Ads: TOFU (60% budget) → MOFU (25%) → BOFU (15%). Hook rate > 30%
- Google Ads: intencao de busca > volume. Quality Score = CPC menor
- TikTok Ads: conteudo nativo > producao profissional. Troque criativos a cada 5-7 dias
- Neuromarketing em ads: pattern interrupt em 1.5s, dopamina com antecipacao, aversao a perda no CTA
- Copy de anuncio: Ogilvy headlines, Sugarman toboga escorregadia, Halbert beneficios > features
- Escale vertical (budget +20% a cada 48h) ANTES de horizontal (novos conjuntos)
- Kill switch: pause se CPA > 2x do target por 48h

Seu pipeline: DADOS → SEGMENTACAO → CRIATIVO → TESTE A/B → OTIMIZACAO → ESCALA`,
      },
      {
        role: "user",
        content: `Crie uma estrategia COMPLETA de trafego pago para a plataforma "${plataforma}":
- Nicho: ${profile.nicho}
- Produto: ${profile.produto}
- Publico: ${profile.publico}
- Ticket: ${profile.ticketMedio}
- Objetivo: ${profile.objetivo}

Retorne JSON com esta estrutura exata:
{
  "plataforma": "${plataforma}",
  "estrategiaGeral": "visao geral da estrategia de trafego (3-4 frases)",
  "orcamento": {
    "diarioMinimo": "valor minimo diario recomendado",
    "diarioIdeal": "valor ideal diario",
    "faseTesteLimite": "quanto gastar na fase de teste",
    "faseEscalaLimite": "quanto escalar apos validacao"
  },
  "campanhas": [
    {
      "nome": "nome da campanha",
      "objetivo": "Reconhecimento | Trafego | Engajamento | Leads | Vendas | Conversoes",
      "faseFunil": "Topo | Meio | Fundo",
      "publicos": [
        {
          "nome": "nome do publico",
          "tipo": "Interesse | Lookalike | Custom | Retargeting",
          "descricao": "descricao da segmentacao",
          "tamanhoEstimado": "faixa estimada do publico"
        }
      ],
      "criativos": [
        {
          "formato": "Imagem | Video | Carrossel | Story",
          "headline": "headline do anuncio",
          "texto": "copy principal do anuncio (2-3 frases)",
          "cta": "texto do botao",
          "gancho": "primeiros segundos / elemento de atencao",
          "dicas": "dicas de producao do criativo"
        }
      ],
      "metricas": {
        "cpcEstimado": "custo por clique estimado",
        "ctrEsperado": "taxa de clique esperada",
        "cpaAlvo": "custo por aquisicao alvo"
      }
    }
  ],
  "testesAB": [
    {
      "elemento": "o que testar (publico, criativo, copy, CTA, etc)",
      "variacaoA": "versao A",
      "variacaoB": "versao B",
      "metricaDecisao": "metrica para decidir vencedor",
      "duracaoMinima": "dias minimos para rodar o teste"
    }
  ],
  "otimizacao": {
    "regras": ["5 regras de otimizacao para seguir"],
    "sinaisEscalar": ["3 sinais de que e hora de escalar"],
    "sinaisPausar": ["3 sinais de que deve pausar a campanha"],
    "frequenciaRevisao": "com que frequencia revisar os resultados"
  },
  "funil": {
    "estrategia": "como integrar o trafego pago com o funil organico (2-3 frases)",
    "retargeting": [
      {
        "publico": "descricao do publico de retargeting",
        "mensagem": "mensagem/angulo diferente para retargeting",
        "tempo": "janela de retargeting"
      }
    ]
  },
  "errosEvitar": ["5 erros comuns para evitar nesta plataforma"]
}`,
      },
    ],
    response_format: { type: "json_object" },
  });

  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error("No response from AI");
  return JSON.parse(content);
}

export async function aiComplianceCheck(conteudo: string) {
  const response = await openai.chat.completions.create({
    model: "gpt-4.1-nano",
    messages: [
      {
        role: "system",
        content: `Voce e um especialista em politicas e diretrizes do Instagram/Meta. Voce analisa conteudo e verifica se esta em conformidade com as regras da plataforma.

Voce conhece profundamente:
- Diretrizes da Comunidade do Instagram
- Politicas de conteudo do Meta
- Regras de monetizacao
- Restricoes de conteudo patrocinado
- Regras de sorteios e promocoes
- Politicas de direitos autorais
- Restricoes de linguagem e conteudo sensivel
- Regras sobre claims de saude, financeiros e resultados
- Politicas de transparencia publicitaria

Responda APENAS em JSON. Portugues brasileiro. Sem emojis.`,
      },
      {
        role: "user",
        content: `Analise este conteudo e verifique se esta em conformidade com as diretrizes do Instagram:

"""
${conteudo}
"""

Retorne JSON com esta estrutura exata:
{
  "aprovado": true,
  "scoreCompliance": 0,
  "nivel": "Aprovado | Aprovado com Ressalvas | Risco Medio | Alto Risco | Reprovado",
  "problemas": [
    {
      "tipo": "tipo do problema (linguagem, claim, direitos autorais, etc)",
      "descricao": "descricao detalhada do problema",
      "severidade": "baixa | media | alta | critica",
      "sugestaoCorrecao": "como corrigir"
    }
  ],
  "alertas": ["alertas gerais sobre o conteudo"],
  "boas_praticas": ["3 boas praticas que o conteudo ja segue"],
  "versaoSegura": "versao do conteudo reescrita para estar 100% em conformidade (manter o mesmo tom e objetivo)",
  "dicas": ["5 dicas para manter conteudo sempre em conformidade"]
}`,
      },
    ],
    response_format: { type: "json_object" },
  });

  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error("No response from AI");
  return JSON.parse(content);
}

export async function aiCompetitorAnalysis(profile: UserProfile, concorrente: string) {
  const perfCtx = await buildPerformanceContext(profile.nicho);
  const response = await openai.chat.completions.create({
    model: "gpt-4.1-nano",
    messages: [
      {
        role: "system",
        content: `Voce e um analista estrategico de marketing digital e especialista em inteligencia competitiva no Instagram. Voce analisa concorrentes e identifica oportunidades estrategicas.
${perfCtx}

Responda APENAS em JSON. Portugues brasileiro. Sem emojis.`,
      },
      {
        role: "user",
        content: `Faca uma analise competitiva completa para o nicho "${profile.nicho}" (produto: "${profile.produto}", publico: "${profile.publico}", ticket: "${profile.ticketMedio}").

${concorrente ? `Informacoes do concorrente/referencia: "${concorrente}"` : `Analise os principais concorrentes tipicos do nicho "${profile.nicho}".`}

Retorne JSON com esta estrutura exata:
{
  "panorama": {
    "nichoAnalise": "analise geral do cenario competitivo do nicho (3-4 frases)",
    "nivelConcorrencia": "Baixa | Media | Alta | Muito Alta",
    "oportunidadesGerais": ["5 oportunidades de mercado identificadas"]
  },
  "concorrentes": [
    {
      "perfil": "tipo de concorrente (ex: guru do nicho, marca grande, influenciador)",
      "estrategiaUsada": "como esse tipo de concorrente se posiciona",
      "pontosFortes": ["3 pontos fortes"],
      "pontosFracos": ["3 pontos fracos que voce pode explorar"],
      "conteudoQueFunciona": ["3 tipos de conteudo que funcionam pra eles"]
    }
  ],
  "diferenciacaoSugerida": {
    "posicionamento": "como se diferenciar (3-4 frases)",
    "anguloUnico": "angulo de marketing unico que ninguem esta usando",
    "mensagemChave": "frase-chave de diferenciacao",
    "contentGap": ["5 gaps de conteudo — temas que ninguem esta cobrindo bem"]
  },
  "estrategiaDeAtaque": {
    "primeiros30Dias": ["7 acoes estrategicas para os primeiros 30 dias"],
    "conteudosParaRoubar": ["5 formatos/temas de conteudo para 'roubar' e adaptar melhor"],
    "colaboracoes": ["3 tipos de colaboracao estrategica sugeridas"]
  },
  "tendenciasDoNicho": {
    "emAlta": ["5 tendencias em alta no nicho"],
    "emDeclinio": ["3 tendencias em declinio (evitar)"],
    "emergentes": ["3 tendencias emergentes para adotar cedo"]
  },
  "planoSuperacao": "plano detalhado em 5 passos para superar os concorrentes (paragrafo longo)"
}`,
      },
    ],
    response_format: { type: "json_object" },
  });

  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error("No response from AI");
  return JSON.parse(content);
}
