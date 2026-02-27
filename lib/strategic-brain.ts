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
    {
      nome: "Prova Social Massiva",
      descricao: "Usa resultados de outros clientes como argumento central",
      abordagem: "Lidere com resultados concretos, depoimentos e numeros que removem a duvida",
      gatilhos: ["prova_social", "autoridade", "pertencimento"],
    },
    {
      nome: "Custo da Inacao",
      descricao: "Mostra quanto custa NAO agir — o preco invisivel de esperar",
      abordagem: "Calcule o prejuizo real de nao resolver o problema agora, torne tangivel o custo de esperar",
      gatilhos: ["urgência", "escassez", "autoridade"],
    },
  ],
  "Construir autoridade": [
    {
      nome: "Especialista Pratico",
      descricao: "Demonstra expertise atraves de conteudo profundo e aplicavel",
      abordagem: "Entregue frameworks, metodos e insights que so um especialista real teria. Mostre, nao diga.",
      gatilhos: ["autoridade", "reciprocidade", "novidade"],
    },
    {
      nome: "Contrarian Expert",
      descricao: "Desafia o senso comum do nicho com argumentos fundamentados",
      abordagem: "Apresente uma visao oposta ao consenso, sustentada por experiencia real. Gera debate e memorabilidade.",
      gatilhos: ["novidade", "autoridade", "antecipacao"],
    },
    {
      nome: "Mentor Generoso",
      descricao: "Entrega gratuitamente o que outros cobram, construindo divida emocional",
      abordagem: "Compartilhe seu melhor conteudo sem pedir nada. Reciprocidade natural gera confianca e seguimento.",
      gatilhos: ["reciprocidade", "autoridade", "pertencimento"],
    },
  ],
  "Crescer seguidores": [
    {
      nome: "Valor Viral",
      descricao: "Conteudo tao util que as pessoas precisam compartilhar",
      abordagem: "Crie formatos salvaveis e compartilhaveis: checklists, frameworks visuais, comparativos. Otimize para descoberta.",
      gatilhos: ["reciprocidade", "novidade", "pertencimento"],
    },
    {
      nome: "Gancho Impossivel",
      descricao: "Ganchos tao fortes que e impossivel nao parar o scroll",
      abordagem: "Domine os primeiros 1.5 segundos. Use dados chocantes, promessas especificas e tensao narrativa.",
      gatilhos: ["novidade", "antecipacao", "autoridade"],
    },
    {
      nome: "Identificacao Instantanea",
      descricao: "Conteudo POV que faz o publico pensar: isso sou eu",
      abordagem: "Use situacoes ultra-especificas do dia a dia do publico. Quanto mais especifico, mais universal parece.",
      gatilhos: ["pertencimento", "reciprocidade", "novidade"],
    },
  ],
  Engajamento: [
    {
      nome: "Debate Estrategico",
      descricao: "Posts que geram opiniao dividida e comentarios organicos",
      abordagem: "Apresente uma tese polemica mas fundamentada. Peca posicionamento. Responda cada comentario.",
      gatilhos: ["novidade", "autoridade", "pertencimento"],
    },
    {
      nome: "Comunidade Ativa",
      descricao: "Transforma seguidores em participantes ativos",
      abordagem: "Use perguntas diretas, enquetes, desafios e conteudo co-criado. Faca a audiencia sentir que participa.",
      gatilhos: ["pertencimento", "reciprocidade", "antecipacao"],
    },
    {
      nome: "Vulnerabilidade Calculada",
      descricao: "Compartilha erros e fracassos reais para gerar conexao profunda",
      abordagem: "Conte uma historia real de fracasso com a licao aprendida. Vulnerabilidade gera empatia e comentarios.",
      gatilhos: ["pertencimento", "reciprocidade", "prova_social"],
    },
  ],
  "Lancar produto": [
    {
      nome: "Antecipacao Progressiva",
      descricao: "Constroi desejo crescente ao longo de dias antes da abertura",
      abordagem: "Dia 1: ative a dor. Dia 2-3: mostre que existe solucao. Dia 4-5: revele bastidores. Dia 6-7: abra com escassez real.",
      gatilhos: ["antecipacao", "escassez", "novidade"],
    },
    {
      nome: "Educacao-para-Venda",
      descricao: "Educa sobre o problema ate o publico perceber sozinho que precisa da solucao",
      abordagem: "Entregue conteudo educativo profundo sobre o problema. Quando apresentar o produto, a conexao e obvia.",
      gatilhos: ["reciprocidade", "autoridade", "antecipacao"],
    },
    {
      nome: "Evento de Lancamento",
      descricao: "Cria um evento com data marcada que gera FOMO",
      abordagem: "Trate o lancamento como um acontecimento. Lista de espera, contagem regressiva, bonus para os primeiros.",
      gatilhos: ["escassez", "urgência", "pertencimento"],
    },
  ],
  "Gerar leads": [
    {
      nome: "Isca de Alto Valor",
      descricao: "Material gratuito tao bom que gera reciprocidade instantanea",
      abordagem: "Crie um recurso gratuito que resolva 1 problema especifico. O publico troca contato por valor real.",
      gatilhos: ["reciprocidade", "autoridade", "novidade"],
    },
    {
      nome: "Diagnostico Personalizado",
      descricao: "Oferece analise individual que qualifica e captura o lead",
      abordagem: "Ofereca diagnostico gratuito via DM ou formulario. Qualifica o lead enquanto entrega valor.",
      gatilhos: ["reciprocidade", "autoridade", "pertencimento"],
    },
    {
      nome: "Micro-Compromisso Progressivo",
      descricao: "Pequenas interacoes que levam naturalmente a captura do lead",
      abordagem: "Comece com enquete, depois caixa de perguntas, depois DM, depois link. Cada passo e natural.",
      gatilhos: ["reciprocidade", "pertencimento", "antecipacao"],
    },
  ],
};

const FRAMEWORKS_POR_OBJETIVO: Record<string, string[]> = {
  "Aumentar vendas": ["PAS", "AIDA", "GHO", "DSF"],
  "Construir autoridade": ["FVB", "4U", "EHS", "ADP"],
  "Crescer seguidores": ["ADP", "4U", "PAS", "FVB"],
  Engajamento: ["EHS", "GHO", "ADP", "DSF"],
  "Lancar produto": ["AIDA", "PAS", "DSF", "GHO"],
  "Gerar leads": ["PAS", "FVB", "ADP", "AIDA"],
};

const INTENSIDADE_POR_TOM: Record<string, TomCalibrado> = {
  Profissional: { intensidade: "moderado", formalidade: "semiformal", emocaoDominante: "confianca", estiloDeFala: "Direto, com dados e argumentos claros. Sem gírias, mas acessível." },
  Descontraido: { intensidade: "suave", formalidade: "informal", emocaoDominante: "leveza", estiloDeFala: "Como uma conversa entre amigos que entendem do assunto." },
  Provocador: { intensidade: "intenso", formalidade: "informal", emocaoDominante: "inconformismo", estiloDeFala: "Questiona o status quo. Fala verdades incomodas com seguranca." },
  Inspirador: { intensidade: "moderado", formalidade: "semiformal", emocaoDominante: "esperanca", estiloDeFala: "Eleva o publico. Mostra possibilidade onde outros veem obstaculo." },
  Educativo: { intensidade: "suave", formalidade: "semiformal", emocaoDominante: "clareza", estiloDeFala: "Explica o complexo de forma simples. Passos claros e aplicaveis." },
  Empatico: { intensidade: "suave", formalidade: "informal", emocaoDominante: "acolhimento", estiloDeFala: "Valida a dor antes de oferecer a solucao. Escuta antes de falar." },
  Divertido: { intensidade: "moderado", formalidade: "informal", emocaoDominante: "alegria", estiloDeFala: "Usa humor e analogias do cotidiano. Informacao embrulhada em entretenimento." },
  Autoritario: { intensidade: "intenso", formalidade: "semiformal", emocaoDominante: "determinacao", estiloDeFala: "Sem rodeios. Fala com certeza absoluta. Exige acao." },
};

function classificarTicket(ticketStr: string): "baixo" | "medio" | "alto" | "premium" {
  const cleaned = ticketStr.replace(/[^\d,\.]/g, "").replace(",", ".");
  const valor = parseFloat(cleaned);
  if (isNaN(valor) || valor <= 0) return "medio";
  if (valor < 100) return "baixo";
  if (valor < 500) return "medio";
  if (valor < 2000) return "alto";
  return "premium";
}

function determinarFasePublico(objetivo: string, ticketCategoria: string): "frio" | "morno" | "quente" {
  if (objetivo === "Crescer seguidores") return "frio";
  if (objetivo === "Construir autoridade" || objetivo === "Engajamento") return "morno";
  if (objetivo === "Aumentar vendas" || objetivo === "Lancar produto") return "quente";
  return "morno";
}

function selecionarDoresAlinhadas(nd: NichoData, objetivo: string, ticketCategoria: string): string[] {
  const dores = [...nd.dores];

  const pesos: Record<string, (dor: string) => number> = {
    "Aumentar vendas": (d) => {
      let w = 0;
      if (/vend|lucr|fatur|result|client|convert|dinheiro|preç/i.test(d)) w += 3;
      if (/gast|invest|pag|cust/i.test(d)) w += 2;
      return w;
    },
    "Construir autoridade": (d) => {
      let w = 0;
      if (/autorid|expert|credib|confian|referên|reconhec|reputaç/i.test(d)) w += 3;
      if (/concorrên|diferenc|destac/i.test(d)) w += 2;
      return w;
    },
    "Crescer seguidores": (d) => {
      let w = 0;
      if (/alcance|visibil|seguid|cresci|engaj|algoritm/i.test(d)) w += 3;
      if (/posta|conteúd|public/i.test(d)) w += 2;
      return w;
    },
    Engajamento: (d) => {
      let w = 0;
      if (/engaj|coment|compart|salv|intera|comunid/i.test(d)) w += 3;
      if (/conex|relacion|fidel/i.test(d)) w += 2;
      return w;
    },
    "Lancar produto": (d) => {
      let w = 0;
      if (/lanca|produto|vend|ofert|convers/i.test(d)) w += 3;
      if (/result|client|cresci/i.test(d)) w += 2;
      return w;
    },
    "Gerar leads": (d) => {
      let w = 0;
      if (/lead|captar|contato|lista|funil/i.test(d)) w += 3;
      if (/client|qualific|prospect/i.test(d)) w += 2;
      return w;
    },
  };

  const pesoFn = pesos[objetivo] || (() => 0);
  const scored = dores.map(d => ({ dor: d, peso: pesoFn(d) + Math.random() }));
  scored.sort((a, b) => b.peso - a.peso);
  return scored.slice(0, 5).map(s => s.dor);
}

function selecionarDesejosAlinhados(nd: NichoData, objetivo: string): string[] {
  const desejos = [...nd.desejos];

  const pesos: Record<string, (d: string) => number> = {
    "Aumentar vendas": (d) => /vend|fatur|lucr|rend|client|result/i.test(d) ? 3 : 0,
    "Construir autoridade": (d) => /referên|autorid|reconhec|expert|reputaç/i.test(d) ? 3 : 0,
    "Crescer seguidores": (d) => /cresci|audiên|alcance|visibil|seguid/i.test(d) ? 3 : 0,
    Engajamento: (d) => /comunid|conex|engaj|interaç|fidelidz/i.test(d) ? 3 : 0,
    "Lancar produto": (d) => /lança|produt|vend|escal|impacto/i.test(d) ? 3 : 0,
    "Gerar leads": (d) => /lead|captar|lista|funil|cresci/i.test(d) ? 3 : 0,
  };

  const pesoFn = pesos[objetivo] || (() => 0);
  const scored = desejos.map(d => ({ desejo: d, peso: pesoFn(d) + Math.random() }));
  scored.sort((a, b) => b.peso - a.peso);
  return scored.slice(0, 4).map(s => s.desejo);
}

function selecionarFramework(objetivo: string, analise: AnalisePost): FrameworkTemplate {
  const siglasPreferidas = FRAMEWORKS_POR_OBJETIVO[objetivo] || ["PAS", "AIDA"];

  if (analise.frameworkMaisUsado) {
    const analitico = FRAMEWORKS_COPY.find(f => f.sigla === analise.frameworkMaisUsado);
    if (analitico && siglasPreferidas.includes(analitico.sigla)) {
      return analitico;
    }
  }

  const sigla = siglasPreferidas[0];
  return FRAMEWORKS_COPY.find(f => f.sigla === sigla) || FRAMEWORKS_COPY[0];
}

function selecionarAngulo(objetivo: string, analise: AnalisePost, ticketCategoria: string): MarketingAngle {
  const angulos = ANGULOS_POR_OBJETIVO[objetivo] || ANGULOS_POR_OBJETIVO["Construir autoridade"];

  if (ticketCategoria === "premium" || ticketCategoria === "alto") {
    const prova = angulos.find(a => a.gatilhos.includes("autoridade") || a.gatilhos.includes("prova_social"));
    if (prova) return prova;
  }

  if (ticketCategoria === "baixo") {
    const urgencia = angulos.find(a => a.gatilhos.includes("urgência") || a.gatilhos.includes("novidade"));
    if (urgencia) return urgencia;
  }

  return angulos[0];
}

function determinarGatilhoPrincipal(objetivo: string, fasePublico: string, ticketCategoria: string): string {
  if (fasePublico === "frio") return "reciprocidade";
  if (fasePublico === "quente" && ticketCategoria === "premium") return "autoridade";
  if (fasePublico === "quente") return "escassez";
  if (objetivo === "Construir autoridade") return "autoridade";
  if (objetivo === "Engajamento") return "pertencimento";
  return "reciprocidade";
}

function determinarPrincipioCialdini(objetivo: string, fasePublico: string): string {
  const mapa: Record<string, string> = {
    "Aumentar vendas": "escassez",
    "Construir autoridade": "autoridade",
    "Crescer seguidores": "reciprocidade",
    Engajamento: "afinidade",
    "Lancar produto": "compromisso",
    "Gerar leads": "reciprocidade",
  };
  return PRINCIPIOS_CIALDINI[mapa[objetivo] || "reciprocidade"];
}

const STORYBRAND_ELEMENTS: Record<string, Partial<StoryBrandElement>> = {
  "Aumentar vendas": {
    villain: "A falta de metodo e a ilusao de que esforco sozinho gera resultado",
    guide: "O especialista que ja percorreu o caminho e simplificou o processo",
    plan: ["Diagnosticar o ponto exato de travamento", "Aplicar o sistema validado passo a passo", "Medir resultados e ajustar semanalmente"],
    ctaType: "direto",
    failureConsequences: ["Continuar trabalhando muito e faturando pouco", "Ver concorrentes crescerem enquanto voce estagna", "Perder janelas de oportunidade no mercado"],
    successVision: ["Faturamento previsivel e crescente", "Clientes chegando pelo organico todos os dias", "Liberdade para focar no que realmente importa"],
  },
  "Construir autoridade": {
    villain: "O ruido do mercado que torna todos os profissionais parecidos",
    guide: "O mentor que mostra como se posicionar como unico no nicho",
    plan: ["Definir seu territorio de expertise unico", "Criar conteudo que demonstra maestria pratica", "Construir provas sociais consistentes"],
    ctaType: "transitorio",
    failureConsequences: ["Ser visto como mais um generico no mercado", "Perder clientes para concorrentes menos qualificados", "Nunca cobrar o que realmente vale"],
    successVision: ["Ser a primeira referencia quando pensam no seu nicho", "Clientes vindo por indicacao e reputacao", "Cobrar premium com filas de espera"],
  },
  "Crescer seguidores": {
    villain: "O algoritmo que esconde conteudo bom e premia o superficial",
    guide: "O estrategista que decodificou como o algoritmo realmente funciona",
    plan: ["Criar ganchos impossiveis de ignorar", "Formatar conteudo para compartilhamento viral", "Manter consistencia estrategica de publicacao"],
    ctaType: "transitorio",
    failureConsequences: ["Postar no vazio sem ninguem ver", "Perder tempo criando conteudo que nao alcanca", "Ficar estagnado enquanto outros crescem"],
    successVision: ["Alcance organico crescente e previsivel", "Comunidade engajada que amplifica sua mensagem", "Novos seguidores qualificados todos os dias"],
  },
  Engajamento: {
    villain: "A superficialidade que cria seguidores fantasmas que nunca interagem",
    guide: "O comunicador que transforma audiencia passiva em comunidade ativa",
    plan: ["Criar conteudo que provoca reflexao e resposta", "Construir rituais de interacao com a audiencia", "Responder e nutrir cada interacao genuina"],
    ctaType: "transitorio",
    failureConsequences: ["Ter milhares de seguidores e zero vendas", "Falar sozinho sem retorno emocional ou financeiro", "Algoritmo reduzindo seu alcance por falta de sinais"],
    successVision: ["Comentarios profundos em cada publicacao", "DMs espontaneas de interesse no seu trabalho", "Comunidade que defende e propaga sua mensagem"],
  },
  "Lancar produto": {
    villain: "O lancamento mal planejado que queima a audiencia e gera frustacao",
    guide: "O estrategista de lancamentos que sabe construir desejo antes de abrir o carrinho",
    plan: ["Fase de aquecimento: ativar a dor e criar antecipacao", "Fase de lancamento: evento + escassez real + prova social", "Fase de fechamento: urgencia genuina + bonus de decisao"],
    ctaType: "direto",
    failureConsequences: ["Investir meses e vender poucas unidades", "Queimar a boa vontade da audiencia com lancamento amador", "Desanimar e abandonar o produto por falta de resultado"],
    successVision: ["Lista de espera ansiosa antes da abertura", "Vendas expressivas nos primeiros minutos", "Depoimentos espontaneos validando a oferta"],
  },
  "Gerar leads": {
    villain: "A invisibilidade que impede clientes ideais de encontrarem voce",
    guide: "O especialista em captacao que transforma atenção em contatos qualificados",
    plan: ["Criar isca de valor irresistivel para o publico certo", "Construir sequencia de nutrição que gera confianca", "Ativar conversao com oferta alinhada ao momento"],
    ctaType: "transitorio",
    failureConsequences: ["Depender apenas de indicacoes imprevisíveis", "Nao ter pipeline de potenciais clientes", "Viver na montanha-russa de meses bons e ruins"],
    successVision: ["Fluxo constante de leads qualificados", "Leads que ja chegam educados e prontos para comprar", "Previsibilidade de faturamento mes a mes"],
  },
};

const BUYER_PSYCHOLOGY_STAGES: BuyerPsychologyStage[] = [
  {
    stage: "unaware",
    label: "Inconsciente",
    description: "O publico nao sabe que tem um problema. Vive no status quo sem questionamento.",
    contentStrategy: "Conteudo de pattern interrupt que revela um problema oculto. Dados chocantes, analogias reveladoras, historias que espelham a situacao do publico sem que ele perceba.",
    copyApproach: "Lidere com curiosidade e identificacao. Nunca mencione produto. Faca o publico pensar: 'sera que isso se aplica a mim?'",
    ctaIntensity: "suave",
  },
  {
    stage: "problem_aware",
    label: "Consciente do Problema",
    description: "Sabe que tem um problema mas nao conhece solucoes. Sente a dor mas nao sabe como resolver.",
    contentStrategy: "Agite a dor com empatia. Mostre as consequencias de nao resolver. Valide os sentimentos e normalize a dificuldade. Introduza que existe caminho.",
    copyApproach: "Use linguagem da dor real do publico. Mostre que voce entende profundamente. Apresente esperanca sem vender diretamente.",
    ctaIntensity: "suave",
  },
  {
    stage: "solution_aware",
    label: "Consciente da Solucao",
    description: "Sabe que existem solucoes mas nao sabe qual escolher. Pesquisa ativamente e compara opcoes.",
    contentStrategy: "Conteudo educativo profundo que demonstra expertise. Comparativos, frameworks, tutoriais. Posicione-se como guia confiavel que entrega valor antes de pedir algo.",
    copyApproach: "Eduque com autoridade. Entregue valor pratico. Diferencie-se mostrando profundidade que concorrentes nao tem.",
    ctaIntensity: "moderado",
  },
  {
    stage: "product_aware",
    label: "Consciente do Produto",
    description: "Conhece seu produto mas ainda nao comprou. Precisa de prova social, garantias e confianca.",
    contentStrategy: "Depoimentos reais, cases detalhados, bastidores do produto, FAQ que mata objecoes. Mostre o que acontece DEPOIS da compra.",
    copyApproach: "Prova social pesada. Responda objecoes antes que sejam levantadas. Mostre resultados especificos e tangiveis.",
    ctaIntensity: "forte",
  },
  {
    stage: "most_aware",
    label: "Totalmente Consciente",
    description: "Ja quer comprar, so precisa do empurrao final. Conhece voce, confia em voce, so precisa da oferta certa.",
    contentStrategy: "Oferta direta com escassez real, bonus exclusivos, condicoes especiais por tempo limitado. CTA claro e sem rodeios.",
    copyApproach: "Va direto ao ponto. Preço, bonus, garantia, deadline. Sem enrolacao. O publico ja esta pronto — facilite a decisao.",
    ctaIntensity: "forte",
  },
];

const EMOTIONAL_SELLING_FRAMEWORK: EmotionalSellingPoint[] = [
  {
    dimension: "Autoconsciencia Emocional",
    description: "Reconhecer e entender as proprias emocoes e como elas afetam a comunicacao com o publico",
    applicationInCopy: "Escreva a partir de experiencias emocionais reais. O publico detecta autenticidade. Compartilhe vulnerabilidades calculadas que criam conexao.",
    triggers: ["historias pessoais de fracasso e superacao", "bastidores emocionais do negocio", "confissoes profissionais que humanizam"],
  },
  {
    dimension: "Empatia Ativa",
    description: "Capacidade de sentir e articular o que o publico sente antes mesmo que ele verbalize",
    applicationInCopy: "Descreva a situacao emocional do publico com tanta precisao que ele pense 'parece que esta falando de mim'. Use linguagem sensorial e emocional.",
    triggers: ["espelhamento da dor com detalhes especificos", "validacao emocional antes de oferecer solucao", "perguntas que revelam auto-reflexao"],
  },
  {
    dimension: "Regulacao Emocional",
    description: "Controlar o tom e a intensidade emocional do conteudo para cada contexto",
    applicationInCopy: "Calibre a intensidade: publico frio precisa de leveza, publico quente suporta provocacao. Nunca use medo excessivo — use tensao produtiva.",
    triggers: ["escalada emocional gradual", "contraste entre dor e possibilidade", "humor como ferramenta de descompressao"],
  },
  {
    dimension: "Habilidades Sociais em Copy",
    description: "Usar dinamicas sociais para criar conversao natural atraves de texto",
    applicationInCopy: "Escreva como se estivesse falando com um amigo em um cafe. Use 'voce' no singular. Faca perguntas retoricas. Crie dialogo mental.",
    triggers: ["tom conversacional direto", "perguntas que geram dialogo interno", "CTAs que parecem convites, nao ordens"],
  },
  {
    dimension: "Motivacao Intrinseca",
    description: "Ativar a motivacao interna do publico ao inves de depender apenas de pressao externa",
    applicationInCopy: "Conecte seu produto a identidade que o publico quer ter. Nao venda o produto — venda quem a pessoa se torna usando ele.",
    triggers: ["declaracoes de identidade: 'voce e o tipo de pessoa que...'", "visao de futuro aspiracional", "pertencimento a grupo seleto"],
  },
];

const FUNNEL_STAGE_STRATEGIES: FunnelStageStrategy[] = [
  {
    stage: "TOFU",
    label: "Topo de Funil — Atracao",
    objective: "Atrair atencao massiva de publico frio e gerar descoberta da marca",
    contentTypes: ["Reels virais com ganchos impossíveis", "Carrosseis educativos salvaveis", "Posts de identificacao (POV)", "Conteudo contrarian que gera debate", "Listas e rankings do nicho"],
    neuroPrinciples: ["Pattern interrupt nos primeiros 1.5 segundos", "Dopamina: promessa de recompensa no conteudo", "Curiosity gap: abrir loops que so fecham no final", "Efeito Von Restorff: ser visivelmente diferente do feed"],
    kpis: ["Alcance", "Impressoes", "Novos seguidores", "Compartilhamentos", "Taxa de visualizacao completa"],
    copyTone: "Leve, curioso, provocador. Zero mencao a produto. 100% valor. O objetivo e fazer o publico querer mais.",
  },
  {
    stage: "MOFU",
    label: "Meio de Funil — Nutricao",
    objective: "Nutrir a audiencia com valor, construir confianca e posicionar como autoridade",
    contentTypes: ["Tutoriais profundos e aplicaveis", "Cases e bastidores com resultados", "Stories de rotina e processo", "Conteudo de objecao (FAQ implicito)", "Comparativos e analises de nicho"],
    neuroPrinciples: ["Reciprocidade: entregar valor que gera divida emocional", "Prova social: depoimentos e numeros reais", "Efeito de mera exposicao: presenca consistente gera familiaridade", "Ancoragem: posicionar seu metodo como padrao de referencia"],
    kpis: ["Salvamentos", "DMs recebidas", "Respostas em Stories", "Tempo de visualizacao", "Retorno ao perfil"],
    copyTone: "Educativo, generoso, autoritativo. Mostre bastidores. Construa relacao. Comece a plantar sementes do produto.",
  },
  {
    stage: "BOFU",
    label: "Fundo de Funil — Conversao",
    objective: "Converter audiencia aquecida em clientes com oferta irresistivel",
    contentTypes: ["Depoimentos e transformacoes detalhadas", "Posts de oferta com escassez real", "Lives de lancamento e Q&A", "Sequencia de Stories de venda", "Conteudo de 'ultimo dia' e urgencia"],
    neuroPrinciples: ["Aversao a perda: o custo de nao agir e maior que o investimento", "Escassez real: vagas ou prazo limitado com prova", "Efeito de enquadramento: preço vs valor da transformacao", "Compromisso: micro-sim antes do grande sim"],
    kpis: ["Cliques no link", "Conversoes", "Revenue", "CAC", "ROAS"],
    copyTone: "Direto, urgente, confiante. Prova social pesada. CTA claro. Responda objecoes. Facilite a decisao.",
  },
];

const TRAFFIC_INTEGRATION_STRATEGIES: Record<string, TrafficIntegrationStrategy> = {
  "Aumentar vendas": {
    organicRole: "Construir autoridade e aquecer audiencia com conteudo de valor. Criar desejo e eliminar objecoes antes do anuncio chegar.",
    paidRole: "Escalar o alcance para publicos frios semelhantes e retargetar quem ja interagiu organicamente. Anuncios de conversao direta.",
    retargetingPsychology: "Quem ja interagiu organicamente tem familiaridade (efeito de mera exposicao). O anuncio de retargeting atua como 'lembrete oportuno', nao como interrupcao. Use criativos de prova social e escassez.",
    frequencyGuidelines: "Retargeting: max 3-4 impressoes/semana. Prospeccao fria: max 2-3 impressoes/semana. Evite fadiga criativa rotacionando 3-5 criativos por conjunto.",
    synergyTactics: ["Post organico viral → amplificar com budget pago para publico semelhante", "Lead magnet organico → retargetar com oferta paga quem baixou", "Depoimento organico → usar como criativo de anuncio", "Stories com engajamento alto → replicar como anuncio em Stories Ads"],
  },
  "Construir autoridade": {
    organicRole: "Criar conteudo profundo que demonstra expertise. Cada post e uma prova viva de conhecimento que nenhum anuncio substitui.",
    paidRole: "Amplificar os melhores conteudos organicos para novos publicos. Campanhas de reconhecimento de marca e alcance.",
    retargetingPsychology: "Retargetar com conteudo de profundidade crescente. Quem viu post basico recebe conteudo avancado. A progressao cria percepcao de expertise.",
    frequencyGuidelines: "Conteudo amplificado: max 2 impressoes/semana. Retargeting de nutricao: max 3 impressoes/semana com criativos variados.",
    synergyTactics: ["Artigo longo organico → promover para publico de interesse", "Live organica → recortar melhores trechos para ads", "Post de framework exclusivo → dark post para publico frio"],
  },
  "Crescer seguidores": {
    organicRole: "Criar conteudo otimizado para compartilhamento e salvamento. Formatos que naturalmente atraem novos seguidores pelo algoritmo.",
    paidRole: "Campanhas de alcance e engajamento para publicos semelhantes aos melhores seguidores. Promover Reels de alto potencial viral.",
    retargetingPsychology: "Quem assistiu Reel completo mas nao seguiu — retargetar com 'melhor do perfil' para fechar o loop de interesse.",
    frequencyGuidelines: "Prospeccao: budget continuo em Reels. Retargeting: max 2 impressoes/semana com CTA de seguir.",
    synergyTactics: ["Reel organico com boa retencao → boost pago imediato", "Carrossel salvavel → promover para lookalike dos salvadores", "Collab organica com creator → amplificar para audiencia do parceiro"],
  },
  Engajamento: {
    organicRole: "Criar conteudo que gera conversa, debate e resposta. Priorizar formatos interativos: enquetes, caixas de perguntas, desafios.",
    paidRole: "Campanhas de engajamento para amplificar posts que ja tem boa interacao organica. Retargetar engajadores com conteudo exclusivo.",
    retargetingPsychology: "Engajadores organicos sao publico quente. Retargetar com conteudo exclusivo cria sensacao de VIP e aprofunda o vinculo.",
    frequencyGuidelines: "Amplificacao de engajamento: budget pulsado em posts de alto potencial. Retargeting: max 3/semana.",
    synergyTactics: ["Post polemico organico → amplificar para gerar debate massivo", "Enquete com alto volume → retargetar participantes com conteudo relacionado", "Desafio organico → promover com ads para viralizar"],
  },
  "Lancar produto": {
    organicRole: "Fase de aquecimento 100% organica: ativar dor, criar antecipacao, compartilhar bastidores. Construir lista de espera antes de investir em ads.",
    paidRole: "Fase de lancamento: retargetar toda a audiencia aquecida com anuncios de conversao. Escalar com lookalike dos compradores iniciais.",
    retargetingPsychology: "Lancamento usa o principio da antecipacao prolongada. Cada touchpoint organico cria familiaridade. O anuncio de abertura atua como gatilho de acao em publico ja desejoso.",
    frequencyGuidelines: "Pre-lancamento: 0 ads, 100% organico. Lancamento: frequencia alta (5-7/semana) por periodo curto (3-7 dias). Pos-lancamento: retargeting de carrinho abandonado.",
    synergyTactics: ["CPL organico → retargetar inscritos com ads de abertura", "Depoimentos de pre-venda → criativos de urgencia", "Contagem regressiva em Stories → complementar com ads de lembrete", "Waitlist organica → Custom Audience para ads de lancamento"],
  },
  "Gerar leads": {
    organicRole: "Criar conteudo que demonstra o valor da isca digital. Cada post educa sobre o problema que a isca resolve, gerando demanda natural.",
    paidRole: "Campanhas de geracao de leads com isca de alto valor. Retargetar engajadores organicos com oferta de lead magnet.",
    retargetingPsychology: "Quem ja consome conteudo organico tem confianca. O anuncio de lead magnet e percebido como extensao natural do valor ja recebido, nao como interrupcao comercial.",
    frequencyGuidelines: "Lead ads: teste continuo com 3-4 criativos. Retargeting: max 4/semana no periodo de captacao ativa.",
    synergyTactics: ["Carrossel educativo organico → CTA para lead magnet no final", "Post de dor → retargetar com ads oferecendo a solucao (isca)", "Stories com caixa de pergunta → responder + oferecer material complementar via ads"],
  },
};

function buildStoryBrand(profile: UserProfile, doresAlinhadas: string[], desejosAlinhados: string[]): StoryBrandElement {
  const template = STORYBRAND_ELEMENTS[profile.objetivo] || STORYBRAND_ELEMENTS["Construir autoridade"];
  return {
    character: `${profile.publico} que enfrenta ${doresAlinhadas[0] || 'desafios reais'} e busca ${desejosAlinhados[0] || 'resultado consistente'}`,
    villain: template?.villain || "A falta de metodo claro e direcionado",
    guide: template?.guide || "O especialista com experiencia pratica comprovada",
    plan: template?.plan || ["Diagnosticar", "Aplicar metodo", "Medir e ajustar"],
    ctaType: template?.ctaType || "transitorio",
    failureConsequences: template?.failureConsequences || ["Continuar estagnado", "Perder oportunidades", "Frustacao crescente"],
    successVision: template?.successVision || ["Resultado previsivel", "Liberdade e confianca", "Reconhecimento no mercado"],
  };
}

function determineBuyerStage(fasePublico: "frio" | "morno" | "quente", objetivo: string): BuyerPsychologyStage {
  const stageMap: Record<string, number> = {
    frio: 0,
    morno: 2,
    quente: 3,
  };
  let idx = stageMap[fasePublico] ?? 2;
  if (objetivo === "Lancar produto" && fasePublico === "quente") idx = 4;
  if (objetivo === "Aumentar vendas" && fasePublico === "quente") idx = 4;
  return BUYER_PSYCHOLOGY_STAGES[idx];
}

function determineFunnelStrategy(fasePublico: "frio" | "morno" | "quente"): FunnelStageStrategy {
  const map: Record<string, number> = { frio: 0, morno: 1, quente: 2 };
  return FUNNEL_STAGE_STRATEGIES[map[fasePublico] ?? 1];
}

function determineTrafficIntegration(objetivo: string): TrafficIntegrationStrategy {
  return TRAFFIC_INTEGRATION_STRATEGIES[objetivo] || TRAFFIC_INTEGRATION_STRATEGIES["Construir autoridade"];
}

export function buildStrategicContext(profile: UserProfile): StrategicContext {
  const nichoData = getNichoData(profile.nicho);
  const safe = {
    dores: nichoData.dores.length > 0 ? nichoData.dores : [`Nao ter clareza sobre ${profile.nicho}`],
    desejos: nichoData.desejos.length > 0 ? nichoData.desejos : [`Ter resultado consistente em ${profile.nicho}`],
    objeções: nichoData.objeções.length > 0 ? nichoData.objeções : ["Nao tenho tempo", "Ja tentei e nao funcionou"],
    vocabulario: nichoData.vocabulario.length > 0 ? nichoData.vocabulario : [profile.nicho],
  };
  const nd: NichoData = { ...nichoData, ...safe };

  const analiseNicho = analisarPostsDoNicho(profile.nicho);
  const postsReferencia = getPostsParaInspirar(profile.nicho, analiseNicho.melhorTipo || "Reel");
  const ticketCategoria = classificarTicket(profile.ticketMedio);
  const fasePublico = determinarFasePublico(profile.objetivo, ticketCategoria);
  const anguloMarketing = selecionarAngulo(profile.objetivo, analiseNicho, ticketCategoria);
  const frameworkIdeal = selecionarFramework(profile.objetivo, analiseNicho);
  const doresAlinhadas = selecionarDoresAlinhadas(nd, profile.objetivo, ticketCategoria);
  const desejosAlinhados = selecionarDesejosAlinhados(nd, profile.objetivo);
  const objecoesChave = nd.objeções.slice(0, 4);
  const tomCalibrado = INTENSIDADE_POR_TOM[profile.tomDeVoz] || INTENSIDADE_POR_TOM["Profissional"];
  const gatilhoPrincipal = determinarGatilhoPrincipal(profile.objetivo, fasePublico, ticketCategoria);
  const principioCialdini = determinarPrincipioCialdini(profile.objetivo, fasePublico);

  const storyBrand = buildStoryBrand(profile, doresAlinhadas, desejosAlinhados);
  const buyerStage = determineBuyerStage(fasePublico, profile.objetivo);
  const emotionalSelling = EMOTIONAL_SELLING_FRAMEWORK;
  const funnelStrategy = determineFunnelStrategy(fasePublico);
  const trafficIntegration = determineTrafficIntegration(profile.objetivo);

  return {
    profile,
    nichoData: nd,
    analiseNicho,
    postsReferencia,
    anguloMarketing,
    frameworkIdeal,
    doresAlinhadas,
    desejosAlinhados,
    objecoesChave,
    tomCalibrado,
    ticketCategoria,
    fasePublico,
    gatilhoPrincipal,
    principioCialdini,
    storyBrand,
    buyerStage,
    emotionalSelling,
    funnelStrategy,
    trafficIntegration,
  };
}

export function gerarGanchoInteligente(ctx: StrategicContext, tipo: string): string {
  const { profile: p, nichoData: nd, analiseNicho, postsReferencia, anguloMarketing, tomCalibrado } = ctx;
  const dorPrincipal = ctx.doresAlinhadas[0] || "nao ter resultado";
  const desejoPrincipal = ctx.desejosAlinhados[0] || "ter resultado real";

  const patterns: Record<string, string[]> = {
    Reel: [
      `${p.publico}: o que eu vou mostrar agora mudou completamente meu ${p.nicho}`,
      `Se voce lida com ${dorPrincipal.toLowerCase()}, presta atencao nestes ${Math.floor(Math.random() * 3 + 3)} pontos`,
      `A real sobre ${p.nicho} que ninguem fala: ${dorPrincipal.toLowerCase()} acontece por UM motivo`,
      `De ${dorPrincipal.toLowerCase()} para ${desejoPrincipal.toLowerCase()} em ${Math.floor(Math.random() * 30 + 15)} dias. O metodo completo.`,
      `Eu testei por 90 dias em ${p.nicho}. O resultado foi esse.`,
      `Verdade incomoda sobre ${p.nicho}: a maioria de ${p.publico} comete esse erro sem perceber`,
    ],
    Carrossel: [
      `O guia que eu queria ter recebido quando comecei em ${p.nicho}`,
      `${p.publico}: esses ${Math.floor(Math.random() * 3 + 3)} passos resolvem ${dorPrincipal.toLowerCase()}`,
      `Framework pratico para ${desejoPrincipal.toLowerCase()} — aplicavel hoje`,
      `O checklist definitivo de ${p.nicho} para ${p.publico}`,
      `${Math.floor(Math.random() * 3 + 3)} erros que custam caro em ${p.nicho} e como corrigir cada um`,
    ],
    Story: [
      `Me responde sinceramente: voce sofre com ${dorPrincipal.toLowerCase()}?`,
      `Bastidores reais: o que eu faço todo dia em ${p.nicho} e que gera resultado`,
      `Desafio rapido para ${p.publico}: faz isso hoje e me conta o resultado`,
      `Quiz: voce sabe a diferença entre ${nd.vocabulario[0] || p.nicho} e ${nd.vocabulario[1] || "resultado"}?`,
    ],
    Legenda: [
      `Ha ${Math.floor(Math.random() * 3 + 1)} anos eu vivia exatamente isso: ${dorPrincipal.toLowerCase()}. Ate que uma decisao mudou tudo.`,
      `Se eu pudesse voltar no tempo e dar um unico conselho sobre ${p.nicho}, seria esse:`,
      `A verdade que ${p.publico} precisa ouvir: ${p.nicho} nao recompensa esforço. Recompensa estrategia.`,
      `Essa conversa vai incomodar, mas precisa acontecer. ${p.nicho} nao e o que te venderam.`,
    ],
  };

  if (postsReferencia.length > 0) {
    const topGancho = postsReferencia[0].gancho;
    if (topGancho) {
      const adapted = topGancho
        .replace(new RegExp(postsReferencia[0].nicho, "gi"), p.nicho)
        .replace(/\b(voce|seu|sua)\b/gi, (m) => m);
      patterns[tipo]?.push(adapted);
    }
  }

  const opcoes = patterns[tipo] || patterns["Reel"];

  if (tomCalibrado.intensidade === "intenso") {
    const provocadores = opcoes.filter(g =>
      /ninguem|erro|real|verdade|incomoda|para de/i.test(g)
    );
    if (provocadores.length > 0) return provocadores[Math.floor(Math.random() * provocadores.length)];
  }

  if (tomCalibrado.intensidade === "suave") {
    const suaves = opcoes.filter(g =>
      /guia|passo|checklist|framework|bastidor|me resp/i.test(g)
    );
    if (suaves.length > 0) return suaves[Math.floor(Math.random() * suaves.length)];
  }

  return opcoes[Math.floor(Math.random() * opcoes.length)];
}

export function gerarSolucaoEstrategica(ctx: StrategicContext, dorEspecifica: string): string {
  const { profile: p, anguloMarketing, frameworkIdeal, desejosAlinhados, tomCalibrado, nichoData: nd } = ctx;
  const desejoAlvo = desejosAlinhados[0] || "resultado consistente";
  const vocTecnico = nd.vocabulario.slice(0, 3).join(", ");

  const solucoesPorAngulo: Record<string, string> = {
    "Dor → Transformacao": `O problema real por tras de "${dorEspecifica.toLowerCase()}" nao e falta de esforco — e falta de metodo direcionado. ${p.publico} que resolvem isso fazem 3 coisas: primeiro, param de consumir informacao dispersa e escolhem UM caminho. Segundo, aplicam tecnicas de ${vocTecnico} com consistencia, nao com intensidade. Terceiro, medem o que importa e eliminam o que nao gera resultado. ${p.produto} foi construido pra encurtar essa jornada — entrega o sistema pronto pra voce so executar.`,

    "Prova Social Massiva": `Mais de centenas de ${p.publico} enfrentavam exatamente "${dorEspecifica.toLowerCase()}". A diferença entre quem resolveu e quem nao resolveu? Um sistema claro. Nao e sobre trabalhar mais — e sobre seguir passos validados por quem ja percorreu esse caminho. Com ${p.produto}, voce recebe o roteiro completo: de "${dorEspecifica.toLowerCase()}" ate "${desejoAlvo.toLowerCase()}", sem improvisar.`,

    "Custo da Inacao": `Faz as contas: cada mes que voce continua com "${dorEspecifica.toLowerCase()}" e um mes de resultado perdido. Multiplica por 6, por 12. O custo de nao agir e invisivel, mas real. A boa noticia: nao precisa ser assim. ${p.produto} e o atalho pra ${p.publico} que entenderam que ${vocTecnico} nao e luxo — e necessidade. E o investimento se paga nos primeiros resultados.`,

    "Especialista Pratico": `Em ${p.nicho}, a diferença entre quem tem resultado e quem nao tem se resume a isso: metodo. Nao inspiracao, nao motivacao — metodo aplicavel. Pra resolver "${dorEspecifica.toLowerCase()}", voce precisa dominar ${vocTecnico}. E aqui esta o passo a passo: identifique exatamente onde esta travado, aplique a tecnica certa pra esse ponto especifico, e repita ate virar rotina. Vou te mostrar como.`,

    "Contrarian Expert": `A maioria de ${p.publico} tenta resolver "${dorEspecifica.toLowerCase()}" da forma errada — fazendo MAIS do que ja nao funciona. A abordagem que gera resultado e contra-intuitiva: faca MENOS, mas com ${vocTecnico} aplicado corretamente. O volume sem estrategia e ruido. A estrategia sem volume gera resultado mais lento, mas consistente. Comece por ai.`,

    "Mentor Generoso": `Vou te dar de graca o que levei tempo pra entender: "${dorEspecifica.toLowerCase()}" nao se resolve com mais informacao. Se resolve com o sistema certo. E o sistema e simples: entenda ${vocTecnico}, aplique com foco no que realmente importa, e ajuste semanalmente. Estou compartilhando isso porque acredito que ${p.publico} merece acesso a informacao que funciona.`,

    "Valor Viral": `Esse conteudo sozinho vale mais do que muitos cursos sobre ${p.nicho}. Pra resolver "${dorEspecifica.toLowerCase()}", aplique esses pontos: 1) Foque em ${vocTecnico} antes de qualquer outra coisa. 2) Simplifique — corte tudo que nao gera resultado direto. 3) Meça, ajuste e repita. Salva esse post e aplica hoje. Depois volta aqui e me conta o resultado.`,

    "Gancho Impossivel": `O que vou te revelar agora muda a forma como voce enxerga "${dorEspecifica.toLowerCase()}". A maioria de ${p.publico} tenta resolver isso com a abordagem errada. O caminho real envolve ${vocTecnico} aplicado de forma estrategica — nao com mais esforco, mas com direcao. E aqui esta exatamente o que fazer.`,

    "Identificacao Instantanea": `Se voce e ${p.publico} e vive "${dorEspecifica.toLowerCase()}", voce nao esta sozinho. E nao e incompetencia. E falta de um sistema que funcione pra SUA realidade. O que funciona: ${vocTecnico} aplicado ao seu contexto especifico. Nao existe formula magica — existe metodo adaptado.`,
  };

  return solucoesPorAngulo[ctx.anguloMarketing.nome] || solucoesPorAngulo["Especialista Pratico"];
}

export function gerarProvaEstrategica(ctx: StrategicContext): string {
  const { profile: p, analiseNicho, postsReferencia, ticketCategoria } = ctx;

  if (postsReferencia.length > 0 && postsReferencia[0].resultado) {
    const ref = postsReferencia[0];
    const views = ref.resultado.views;
    if (views > 100000) {
      return `Conteudo com esse formato ja alcancou mais de ${Math.round(views / 1000)}K pessoas no nicho de ${p.nicho}. Nao e teoria — sao numeros reais de posts que aplicaram essa mesma estrategia. Os resultados estao nos destaques.`;
    }
  }

  if (ticketCategoria === "premium" || ticketCategoria === "alto") {
    return `${p.publico} que investem em ${p.produto} compartilham um padrao: resultados visiveis nas primeiras semanas de aplicacao. Nao prometo milagre — prometo metodo. E metodo, quando aplicado com consistencia, gera resultado previsivel. Os depoimentos estao nos destaques do perfil.`;
  }

  return `Esse metodo ja foi aplicado por ${p.publico} em cenarios reais de ${p.nicho}. Quem segue o processo e reporta resultados tangiveis. A prova esta nos resultados compartilhados regularmente neste perfil — sem filtro, sem edicao.`;
}

export function gerarCTAEstrategico(ctx: StrategicContext): string {
  const { profile: p, fasePublico, gatilhoPrincipal, ticketCategoria } = ctx;

  const ctasPorFase: Record<string, string[]> = {
    frio: [
      `Salva esse post — voce vai precisar consultar de novo.`,
      `Segue o perfil pra receber conteudo como esse toda semana.`,
      `Compartilha nos stories e marca alguem que precisa ver isso.`,
      `Comenta qual dica voce vai aplicar primeiro.`,
    ],
    morno: [
      `Me manda um oi no DM e te passo um material complementar sobre ${p.nicho}.`,
      `Comenta "${p.nicho.split(" ")[0].toUpperCase()}" que te envio o guia completo no direct.`,
      `Ativa o sininho pra nao perder o proximo conteudo — vem coisa grande.`,
      `Link na bio pra acessar o material gratuito sobre ${p.nicho}.`,
    ],
    quente: [
      `Link na bio pra conhecer ${p.produto}. Condicao especial pra quem entrar essa semana.`,
      `Comenta QUERO que te mando os detalhes de ${p.produto} no direct.`,
      `Me manda DM com a palavra "${p.nicho.split("/")[0].trim().toUpperCase()}" e te mostro como ${p.produto} funciona na pratica.`,
      `Vagas limitadas. Link na bio pra garantir o seu lugar.`,
    ],
  };

  const opcoes = ctasPorFase[fasePublico] || ctasPorFase["morno"];
  return opcoes[Math.floor(Math.random() * opcoes.length)];
}

export function gerarRaciocinioEstrategico(ctx: StrategicContext): string {
  const { anguloMarketing, frameworkIdeal, tomCalibrado, ticketCategoria, fasePublico, analiseNicho, profile: p } = ctx;

  const partes: string[] = [
    `ANGULO: ${anguloMarketing.nome} — ${anguloMarketing.descricao}.`,
    `FRAMEWORK: ${frameworkIdeal.sigla} (${frameworkIdeal.nome}) — selecionado porque ${frameworkIdeal.descricao.toLowerCase()} e o mais eficaz para o objetivo "${p.objetivo}".`,
    `TOM: ${p.tomDeVoz} (${tomCalibrado.intensidade}) — ${tomCalibrado.estiloDeFala}`,
    `PUBLICO: Fase ${fasePublico} — ${fasePublico === "frio" ? "atrair e gerar valor" : fasePublico === "morno" ? "nutrir e construir confianca" : "converter com prova e escassez"}.`,
    `TICKET: ${ticketCategoria} — ${ticketCategoria === "premium" || ticketCategoria === "alto" ? "conteudo de alto valor percebido, prova social forte" : "acessibilidade, volume de conversao"}.`,
  ];

  if (analiseNicho.totalPosts > 0) {
    partes.push(`DADOS: Posts nesse nicho tem media de ${analiseNicho.mediaViews} views e ${analiseNicho.taxaEngajamento}% de engajamento. Formato top: ${analiseNicho.melhorTipo}.`);
  }

  return partes.join("\n");
}
