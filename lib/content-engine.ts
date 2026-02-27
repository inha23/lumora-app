import {
  getNichoData,
  NichoData,
  FRAMEWORKS_COPY,
  FrameworkTemplate,
  GATILHOS_MENTAIS,
  PRINCIPIOS_CIALDINI,
  ALGORITMO_INSTAGRAM,
  ESTRUTURAS_REEL,
  ESTRUTURAS_CARROSSEL,
  ESTRUTURAS_STORY,
  ESTRUTURAS_LEGENDA,
  TOM_ADAPTACOES,
  getHashtags,
} from "./knowledge-base";
import {
  getPostsParaInspirar,
  analisarPostsDoNicho,
  PostDeSucesso,
  AnalisePost,
  POSTS_DE_SUCESSO,
} from "./posts-database";
import {
  buildStrategicContext,
  StrategicContext,
  gerarGanchoInteligente,
  gerarSolucaoEstrategica,
  gerarProvaEstrategica,
  gerarCTAEstrategico,
  gerarRaciocinioEstrategico,
} from "./strategic-brain";

export interface UserProfile {
  nicho: string;
  publico: string;
  produto: string;
  ticketMedio: string;
  tomDeVoz: string;
  objetivo: string;
}

export interface StrategyResult {
  posicionamento: string;
  promessa: string;
  diferencial: string;
  linhaEditorial: string[];
  frameworkRecomendado: FrameworkTemplate;
  identidadeVerbal: {
    tomDescricao: string;
    frasesExemplo: string[];
    palavrasChave: string[];
    evitar: string[];
  };
  planoAcao: string[];
  analiseNicho: {
    doresPrincipais: string[];
    desejosPrincipais: string[];
    objecoesPrincipais: string[];
    subnichosSugeridos: string[];
    tiposConteudoTop: string[];
  };
}

export interface ContentResult {
  tipo: string;
  tema: string;
  gancho: string;
  dor: string;
  solucao: string;
  prova: string;
  cta: string;
  conteudoCompleto: string;
  dicas: string[];
  frameworkUsado: string;
  hashtags: string[];
  estruturaNome: string;
}

export interface SalesResult {
  tipo: string;
  titulo: string;
  conteudo: string;
}

export interface CalendarDay {
  dia: number;
  categoria: "autoridade" | "conexao" | "venda" | "prova";
  tipo: string;
  tema: string;
  gancho: string;
  resumo: string;
  framework: string;
  objetivo: string;
}

const NICHOS = [
  "Marketing Digital",
  "Fitness / Academia",
  "Saúde Mental / Bem-estar",
  "Empreendedorismo",
  "Coaching / Desenvolvimento Pessoal",
  "Moda / Estilo",
  "Culinária / Receitas",
  "Finanças Pessoais",
  "Beleza / Skincare",
  "Tecnologia",
  "Educação",
  "Maternidade / Paternidade",
  "Viagem / Travel",
  "Pets / Animais",
  "Relacionamentos",
  "Decoração / Casa",
  "Direito / Advocacia",
  "Saúde / Medicina",
  "Fotografia",
  "Música",
  "Gastronomia",
  "Psicologia",
  "Arquitetura",
  "Estética",
  "Outro",
];

const TONS_DE_VOZ = [
  "Profissional",
  "Descontraído",
  "Provocador",
  "Inspirador",
  "Educativo",
  "Empático",
  "Divertido",
  "Autoritário",
];

const OBJETIVOS = [
  "Aumentar vendas",
  "Construir autoridade",
  "Crescer seguidores",
  "Engajamento",
  "Lançar produto",
  "Gerar leads",
];

export { NICHOS, TONS_DE_VOZ, OBJETIVOS };

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickN<T>(arr: T[], n: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(n, arr.length));
}

function fillAll(text: string, p: UserProfile, nd: NichoData): string {
  const dorAtual = pick(nd.dores);
  const desejoAtual = pick(nd.desejos);
  return text
    .replace(/\{nicho\}/g, p.nicho)
    .replace(/\{publico\}/g, p.publico)
    .replace(/\{produto\}/g, p.produto)
    .replace(/\{ticket\}/g, p.ticketMedio)
    .replace(/\{tema\}/g, p.nicho)
    .replace(/\{benefício_principal\}/g, desejoAtual)
    .replace(/\{dor_como_pergunta\}/g, dorAtual.toLowerCase())
    .replace(/\{dor\}/g, dorAtual)
    .replace(/\{desejo\}/g, desejoAtual)
    .replace(/\{n\}/g, String(Math.floor(Math.random() * 400) + 100))
    .replace(/\{prazo\}/g, pick(["sexta-feira", "domingo", "48 horas", "amanha"]))
    .replace(/\{bonus\}/g, `bonus exclusivo de ${p.nicho}`)
    .replace(/\{valor\}/g, `${Math.floor(Math.random() * 50 + 10)}K`)
    .replace(/\{nota\}/g, String((Math.random() * 0.5 + 4.5).toFixed(1)))
    .replace(/\{anos\}/g, String(Math.floor(Math.random() * 8) + 3))
    .replace(/\{area\}/g, p.nicho);
}

interface GanchoTemplate {
  template: string;
  sentimento: string;
}

const GANCHOS_REEL: GanchoTemplate[] = [
  { template: "Você posta todo dia e não vende nada? Eu sei o motivo.", sentimento: "Provocador" },
  { template: "POV: Você finalmente descobriu como {nicho} funciona de verdade", sentimento: "Inspirador" },
  { template: "Você está cometendo este erro em {nicho} e nem sabe", sentimento: "Educativo" },
  { template: "Todo mundo disse que era loucura. Eu fiz assim mesmo.", sentimento: "Inspirador" },
  { template: "Se você e {publico}, PARA tudo e assiste isso.", sentimento: "Urgente" },
  { template: "3 coisas que {publico} precisa parar de fazer AGORA.", sentimento: "Provocador" },
  { template: "Fiz isso por 30 dias e o resultado me chocou.", sentimento: "Curiosidade" },
  { template: "Ninguém te conta isso sobre {nicho}. Mas eu vou contar.", sentimento: "Revelador" },
  { template: "O segredo que mudou meu {nicho} pra sempre.", sentimento: "Misterioso" },
  { template: "Testei por 90 dias. O resultado real, sem filtro.", sentimento: "Autêntico" },
  { template: "Você não precisa de mais informação. Precisa disso.", sentimento: "Provocador" },
  { template: "Em 60 segundos vou te ensinar o que levei anos pra aprender.", sentimento: "Educativo" },
  { template: "Me disseram que {nicho} era impossível. Olha meu resultado.", sentimento: "Inspirador" },
  { template: "O erro #1 que {publico} comete (e como corrigir em 1 dia)", sentimento: "Educativo" },
  { template: "Se {nicho} não está funcionando pra você, o problema é esse.", sentimento: "Provocador" },
  { template: "Quanto custa NÃO resolver isso no seu {nicho}?", sentimento: "Reflexivo" },
  { template: "A estratégia que ninguém está usando em {nicho}.", sentimento: "Revelador" },
  { template: "Você está a 1 decisão de transformar seu {nicho}.", sentimento: "Inspirador" },
  { template: "Aqui está a prova de que {nicho} funciona.", sentimento: "Social Proof" },
  { template: "Para de fazer isso se você quer resultado em {nicho}.", sentimento: "Autoritário" },
  { template: "A diferença entre quem tem resultado e quem não tem em {nicho}.", sentimento: "Educativo" },
  { template: "Eu comecei do zero. Hoje, {nicho} é minha vida.", sentimento: "Inspirador" },
  { template: "Verdade difícil sobre {nicho} que você precisa ouvir.", sentimento: "Honesto" },
  { template: "Como fiz R$ {valor} com {nicho} sem gastar com anúncio.", sentimento: "Revelador" },
  { template: "5 sinais de que você está no caminho certo em {nicho}.", sentimento: "Motivador" },
  { template: "O que eu faria se tivesse que começar {nicho} do zero hoje.", sentimento: "Educativo" },
  { template: "Seu {nicho} não decola? Assiste até o final.", sentimento: "Provocador" },
  { template: "Isso aqui vale mais que qualquer curso de {nicho}.", sentimento: "Valor" },
  { template: "A maior mentira que te contaram sobre {nicho}.", sentimento: "Provocador" },
  { template: "Em 2025, quem fizer isso em {nicho} vai dominar.", sentimento: "Futurista" },
];

const GANCHOS_CARROSSEL: GanchoTemplate[] = [
  { template: "Salva esse post: é um mini-curso gratuito de {nicho}.", sentimento: "Valor" },
  { template: "O guia definitivo que todo {publico} precisa ter.", sentimento: "Educativo" },
  { template: "5 erros que estão sabotando seu {nicho} (e como corrigir)", sentimento: "Revelador" },
  { template: "{publico}: esse checklist vai mudar seu jogo.", sentimento: "Prático" },
  { template: "Meu método exato para {nicho}. Sem segredo.", sentimento: "Transparente" },
  { template: "Em 7 dias você vai dominar isso. Começa aqui.", sentimento: "Motivador" },
  { template: "A checklist que uso todo dia em {nicho}.", sentimento: "Prático" },
  { template: "Mitos e Verdades sobre {nicho} que você PRECISA saber.", sentimento: "Educativo" },
  { template: "O passo a passo que levou meu {nicho} do zero ao resultado.", sentimento: "Inspirador" },
  { template: "Ferramentas gratuitas que todo {publico} deveria usar.", sentimento: "Útil" },
  { template: "Antes vs Depois: o que mudou no meu {nicho}.", sentimento: "Transformação" },
  { template: "Se você só puder ler 1 post sobre {nicho}, que seja esse.", sentimento: "Autoridade" },
  { template: "O framework que uso para {nicho}. Roube a vontade.", sentimento: "Generoso" },
  { template: "Comparativo honesto: o que funciona vs o que não funciona em {nicho}.", sentimento: "Educativo" },
  { template: "Os 3 pilares que sustentam qualquer sucesso em {nicho}.", sentimento: "Estruturado" },
  { template: "Tudo o que aprendi em 1 ano de {nicho}, resumido em 8 slides.", sentimento: "Valor" },
  { template: "O mapa completo de {nicho} para iniciantes.", sentimento: "Educativo" },
  { template: "Como transformar {nicho} em renda real. Passo a passo.", sentimento: "Prático" },
  { template: "As perguntas que {publico} mais me faz. Respondidas.", sentimento: "FAQ" },
  { template: "O que eu faria diferente se começasse {nicho} hoje.", sentimento: "Reflexivo" },
];

const GANCHOS_LEGENDA: GanchoTemplate[] = [
  { template: "Vou te contar exatamente o que faço. Sem promessa falsa, sem filtro.", sentimento: "Transparente" },
  { template: "A verdade nua e crua sobre {nicho} que ninguém quer ouvir.", sentimento: "Honesto" },
  { template: "Se eu pudesse dar um único conselho sobre {nicho}, seria esse:", sentimento: "Educativo" },
  { template: "Não é sorte. Não é talento. Não é privilégio. É isso aqui.", sentimento: "Provocador" },
  { template: "Você não precisa de mais motivação. Precisa de uma estratégia que funciona.", sentimento: "Prático" },
  { template: "Eu estava a ponto de desistir de {nicho}. Até que isso aconteceu.", sentimento: "Storytelling" },
  { template: "O maior erro que {publico} comete é achar que {nicho} é simples.", sentimento: "Revelador" },
  { template: "Tenho experiência em {nicho}. Aqui está o que eu gostaria que alguém tivesse me dito no começo.", sentimento: "Mentor" },
  { template: "Essa é a conversa que todo {publico} precisa ter consigo mesmo.", sentimento: "Reflexivo" },
  { template: "Antes de investir em {nicho}, leia isso até o final.", sentimento: "Educativo" },
  { template: "As 3 lições mais caras que aprendi em {nicho}. Literalmente.", sentimento: "Experiência" },
  { template: "Eu não nasci sabendo {nicho}. Cheguei aqui por um caminho que você também pode percorrer.", sentimento: "Inspirador" },
  { template: "Pare de buscar a fórmula mágica de {nicho}. Busque isso.", sentimento: "Provocador" },
  { template: "Se você lesse isso 1 ano atrás, tudo seria diferente no seu {nicho}.", sentimento: "Impacto" },
  { template: "Hoje eu vou ser brutalmente honesto sobre {nicho}. Desculpa antecipado.", sentimento: "Direto" },
];

const GANCHOS_STORY: GanchoTemplate[] = [
  { template: "Me responde essa: qual sua maior dificuldade em {nicho}?", sentimento: "Interativo" },
  { template: "Enquete rápida sobre {nicho}. Clica aí.", sentimento: "Interativo" },
  { template: "Bastidores: como é minha rotina real com {nicho}", sentimento: "Autêntico" },
  { template: "Desafio do dia: aplica isso no seu {nicho} e me conta", sentimento: "Engajamento" },
  { template: "Minha opinião sincera sobre o que está acontecendo em {nicho}", sentimento: "Honesto" },
  { template: "Vou te mostrar algo que {publico} não espera ver", sentimento: "Curiosidade" },
  { template: "Se você pudesse mudar 1 coisa no seu {nicho}, o que seria?", sentimento: "Reflexivo" },
  { template: "To testando algo novo em {nicho}. Quer ver o resultado?", sentimento: "Bastidor" },
  { template: "Dica rápida de {nicho} que leva 2 minutos pra aplicar", sentimento: "Prático" },
  { template: "O que aconteceu quando fiz X em {nicho}. Resultado real.", sentimento: "Prova" },
  { template: "Quiz: você sabe a resposta certa sobre {nicho}?", sentimento: "Gamificação" },
  { template: "Caixa de perguntas: manda tua dúvida sobre {nicho}", sentimento: "Interativo" },
];

const GANCHOS_POR_TIPO: Record<string, GanchoTemplate[]> = {
  Reel: GANCHOS_REEL,
  Carrossel: GANCHOS_CARROSSEL,
  Legenda: GANCHOS_LEGENDA,
  Story: GANCHOS_STORY,
};

const CTAS_POR_OBJETIVO: Record<string, string[]> = {
  "Aumentar vendas": [
    "Link na bio pra começar agora. Não deixa pra depois.",
    "Comenta QUERO que te mando os detalhes no direct.",
    "Me manda um oi no DM e eu te mostro como funciona.",
    "Clica no link da bio e garante sua vaga antes que feche.",
    "Quer transformar seu {nicho}? O primeiro passo está na bio.",
  ],
  "Construir autoridade": [
    "Salva esse post pra consultar quando precisar.",
    "Se esse conteúdo faz sentido pra você, compartilha nos stories.",
    "Comenta aqui embaixo qual dica foi mais útil pra você.",
    "Ativa o sininho pra não perder os próximos conteúdos.",
    "Compartilha com aquele amigo que precisa ver isso.",
  ],
  "Crescer seguidores": [
    "Segue o perfil pra mais conteúdo como esse todo dia.",
    "Compartilha nos stories e marca alguém que precisa ver.",
    "Se chegou até aqui, dá um toque no botão de seguir.",
    "Marca 3 amigos que precisam dessa informação.",
    "Salva, compartilha e segue. Tem muito mais vindo.",
  ],
  "Engajamento": [
    "Me conta nos comentários: qual sua opinião sobre isso?",
    "Comenta SIM se você concorda ou NÃO se discorda.",
    "Marca alguém que precisa ler isso hoje.",
    "Manda essa publicação nos stories e me marca.",
    "Qual dessas dicas você vai aplicar primeiro? Comenta aí.",
  ],
  "Lançar produto": [
    "Quer ser avisado em primeira mão? Comenta EU QUERO.",
    "Se inscreva na lista de espera \u2014 link na bio.",
    "Ative as notificações pra não perder o lançamento.",
    "Comenta LISTA e eu te coloco na prioridade.",
    "Salva esse post e fica atento: vem coisa grande por aí.",
  ],
  "Gerar leads": [
    "Quer receber o material completo? Comenta MATERIAL.",
    "Link na bio pra baixar o guia gratuito.",
    "Me manda 'QUERO' no direct que te envio o conteúdo exclusivo.",
    "Comenta EMAIL que te mando o material completo.",
    "Baixe gratuitamente o checklist completo — link na bio.",
  ],
};

export function generateStrategy(profile: UserProfile): StrategyResult {
  const ctx = buildStrategicContext(profile);
  const nd = ctx.nichoData;
  const tomInfo = TOM_ADAPTACOES[profile.tomDeVoz] || TOM_ADAPTACOES["Profissional"];
  const framework = ctx.frameworkIdeal;

  const posicionamentos: Record<string, string> = {
    "Aumentar vendas": `Você é o especialista em ${profile.nicho} que não fica só no conteúdo bonito \u2014 você cria conteúdo que VENDE. Seu posicionamento central: ajudar ${profile.publico} a resolver problemas reais com ${profile.produto}, transformando cada post em uma peça estratégica do funil de conversão. Você se diferencia por entregar resultado mensurável, não apenas engajamento vazio. ${profile.publico} segue você porque confiam que cada conteúdo os aproxima de uma compra inteligente.`,

    "Construir autoridade": `Você é a referência #1 em ${profile.nicho} para ${profile.publico}. Enquanto outros reproduzem o que leram em artigos, você compartilha experiência prática e resultados reais com ${profile.produto}. Seu conteúdo é tão profundo e útil que as pessoas salvam, compartilham e citam você como fonte. Sua marca pessoal se sustenta em 3 pilares: conhecimento comprovado, linguagem acessível e resultados tangíveis.`,

    "Crescer seguidores": `Você é o criador de conteúdo em ${profile.nicho} que produz posts impossíveis de ignorar. Seu posicionamento: ser a porta de entrada de ${profile.publico} no mundo de ${profile.nicho}. Cada conteúdo é otimizado para atração \u2014 ganchos irresistíveis, valor imediato e chamadas que fazem a pessoa querer seguir pra não perder o próximo. Você cresce rápido porque resolve dores reais de ${profile.publico} em formatos que viralizam.`,

    "Engajamento": `Você é mais que um perfil de ${profile.nicho} \u2014 você é uma comunidade. ${profile.publico} não só assiste, eles participam, comentam, compartilham e voltam todo dia. Seu diferencial: criar conteúdo que gera conversa, não apenas visualização. Você transforma seguidores passivos em membros ativos que se sentem parte de algo maior. Cada post é um convite para interagir.`,

    "Lançar produto": `Você é o expert em ${profile.nicho} que está construindo algo grande: o lançamento de ${profile.produto}. Seu posicionamento nos próximos 30 dias: educar ${profile.publico} sobre o problema, provar que a solução existe e criar antecipação irresistível para o momento da oferta. Cada conteúdo é uma semente plantada para a colheita do lançamento. Quando abrir as vendas, ${profile.publico} já vai estar pronto para comprar.`,

    "Gerar leads": `Você é o estrategista de ${profile.nicho} que transforma conteúdo orgânico em uma máquina de captação. Seu posicionamento: entregar tanto valor gratuito que ${profile.publico} se pergunta "se o gratuito é assim, imagina o pago". Cada post funciona como um ímã: atrai, qualifica e direciona ${profile.publico} para seu funil \u2014 seja DM, link na bio ou lista de espera. Seus leads chegam quentes porque já consumiram valor real.`,
  };

  const promessas: Record<string, string> = {
    "Aumentar vendas": `Transformar seu Instagram em um canal de vendas previsível e consistente. ${profile.publico} vai encontrar seu conteúdo, confiar na sua expertise e se tornar cliente de ${profile.produto} \u2014 sem depender de anúncios pagos, sem táticas manipuladoras, com um fluxo natural de conteúdo para venda.`,

    "Construir autoridade": `Se tornar a primeira opção que ${profile.publico} pensa quando precisa de ${profile.nicho}. Você vai construir uma reputação digital sólida onde cada post reforça sua expertise, cada interação aumenta a confiança e cada resultado compartilhado consolida sua posição como a voz mais credível do nicho.`,

    "Crescer seguidores": `Atrair ${profile.publico} qualificados de forma orgânica e consistente. Não se trata de número vazio \u2014 cada novo seguidor é alguém genuinamente interessado em ${profile.nicho} e com potencial para se tornar cliente de ${profile.produto}. Crescimento real = pessoas reais que se importam.`,

    "Engajamento": `Criar uma comunidade onde ${profile.publico} não só consome, mas participa ativamente. Comentários significativos, compartilhamentos espontâneos, DMs de gratidão e salvamentos consistentes. O engajamento real gera favorecimento do algoritmo, que gera mais alcance, que gera mais engajamento \u2014 um ciclo virtuoso.`,

    "Lançar produto": `Construir uma jornada de conteúdo tão poderosa que quando ${profile.produto} for lançado, ${profile.publico} já vai estar convencido de que precisa dele. Zero achismo, zero surpresa \u2014 uma sequência estratégica que transforma desconhecidos em compradores ansiosos em 30 dias.`,

    "Gerar leads": `Captar contatos qualificados de ${profile.publico} que já chegam interessados, educados e prontos para avançar. Cada conteúdo orgânico funciona como um filtro natural: atrai quem tem o perfil certo e afasta quem não é seu público. Leads quentes sem gastar com anúncio.`,
  };

  const linhasEditoriais = [
    `EDUCATIVO (40% dos posts): Ensinar ${profile.publico} sobre ${profile.nicho} com dicas práticas, tutoriais, frameworks e métodos aplicáveis no mesmo dia. Formato ideal: Carrossel educativo e Reel tutorial.`,
    `AUTORIDADE (20% dos posts): Conteúdo que comprova sua expertise — bastidores do trabalho com ${profile.produto}, opiniões firmes sobre ${profile.nicho}, dados e resultados concretos. Formato ideal: Reel de bastidores e Legenda longa.`,
    `CONEXÃO (20% dos posts): Histórias pessoais, vulnerabilidade, erros cometidos e lições aprendidas em ${profile.nicho}. Humaniza sua marca e cria vínculo emocional com ${profile.publico}. Formato ideal: Story sequência e Legenda storytelling.`,
    `PROVA SOCIAL (10% dos posts): Resultados de clientes, depoimentos, números, prints de feedback sobre ${profile.produto}. Formato ideal: Carrossel antes/depois e Story com prints.`,
    `VENDA DIRETA (10% dos posts): Ofertas claras de ${profile.produto}, com gatilhos de urgência, escassez e prova. Formato ideal: Reel de oferta e Story com link.`,
  ];

  const frasesExemplo = gerarFrasesExemploPorTom(profile);

  const palavrasEvitar: Record<string, string[]> = {
    "Profissional": ["tipo assim", "ne", "kkkk", "mano", "caramba"],
    "Descontraído": ["conforme supracitado", "outrossim", "destarte"],
    "Provocador": ["talvez", "quem sabe", "na minha humilde opinião"],
    "Inspirador": ["impossível", "não dá", "desista", "não vale a pena"],
    "Educativo": ["óbvio", "todo mundo sabe", "é fácil"],
    "Empático": ["supera isso", "para de drama", "é simples"],
    "Divertido": ["no entanto", "por conseguinte", "em suma"],
    "Autoritário": ["talvez", "eu acho", "pode ser que", "não tenho certeza"],
  };

  const planosAcao: Record<string, string[]> = {
    "Aumentar vendas": [
      "Semana 1-2: Publique 80% conteúdo educativo para aquecer a audiência e ganhar confiança",
      "Semana 2-3: Introduza stories de bastidores mostrando como {produto} resolve problemas reais",
      "Semana 3: Compartilhe 3 provas sociais (depoimentos, resultados, prints)",
      "Semana 4: Faça uma campanha de vendas de 5-7 dias com gatilho de escassez real",
      "Diariamente: Responda DMs com script de vendas consultivo (pergunte antes de oferecer)",
      "2x por semana: Story com caixa de perguntas para identificar objeções e respondê-las publicamente",
    ],
    "Construir autoridade": [
      "Semana 1: Publique 5 Carrosséis educativos profundos sobre {nicho} (conteúdo de referência que as pessoas salvam)",
      "Semana 2: Crie 3 Reels com opiniões firmes sobre tendências de {nicho}",
      "Semana 3: Publique legendas longas com storytelling pessoal e lições de {nicho}",
      "Semana 4: Faça um post de resultados/números + abra caixa de perguntas nos stories",
      "Diariamente: Comente em 5-10 posts de perfis grandes do seu nicho com insights relevantes",
      "Semanalmente: Publique 1 conteúdo 'polêmico' com opinião forte e bem fundamentada",
    ],
    "Crescer seguidores": [
      "Diariamente: Publique 1 Reel otimizado para alcance (gancho forte nos 1.5s, duração 30-60s)",
      "3x por semana: Carrossel com conteúdo salvável (checklist, tutorial, framework)",
      "Diariamente: 3-5 Stories para manter presença e engajamento",
      "2x por semana: Comente em posts virais do nicho com insights que atraem cliques no perfil",
      "Semanalmente: Analise seus 3 posts com maior alcance e crie variações do mesmo tema",
      "Quinzenalmente: Colabore com outro criador do nicho para alcance cruzado",
    ],
    "Engajamento": [
      "Diariamente: Story com sticker interativo (enquete, pergunta, quiz) como primeiro story do dia",
      "3x por semana: Post com pergunta no final que gere debate nos comentários",
      "Semanalmente: Crie um post polêmico (opinião forte) que gere compartilhamentos",
      "2x por semana: Responda perguntas da audiência em formato de Reel",
      "Diariamente: Responda TODOS os comentários nos primeiros 60 minutos",
      "Semanalmente: Faça live ou Q&A para aprofundar conexão com a comunidade",
    ],
    "Lançar produto": [
      "Semana 1: Conteúdo educativo sobre o PROBLEMA que {produto} resolve (crie consciência da dor)",
      "Semana 2: Conteúdo mostrando SOLUÇÕES parciais + bastidores da criação de {produto}",
      "Semana 3: Prova social + antecipação (contagem regressiva, spoilers, depoimentos de beta testers)",
      "Semana 4: Lançamento com campanha de 5-7 dias (abertura, conteúdo, FAQ, urgência, fechamento)",
      "Diariamente: Stories nutrindo a lista de espera com conteúdo exclusivo",
      "3x por semana: Responda objeções publicamente nos Stories e Reels",
    ],
    "Gerar leads": [
      "2x por semana: Carrossel educativo profundo com CTA para material gratuito (link na bio)",
      "3x por semana: Reel com dica rápida + CTA 'comenta MATERIAL que te envio'",
      "Diariamente: Stories com micro-conteúdo de valor + link para lista/isca digital",
      "Semanalmente: Publique um 'mini-curso gratuito' em formato de carrossel de 10 slides",
      "2x por semana: Use caixa de perguntas nos stories para coletar dúvidas e converter em DMs",
      "Quinzenalmente: Faça uma live gratuita sobre {nicho} com CTA para isca digital",
    ],
  };

  const plano = (planosAcao[profile.objetivo] || planosAcao["Construir autoridade"]).map(
    (a) => a.replace(/\{produto\}/g, profile.produto).replace(/\{nicho\}/g, profile.nicho)
  );

  return {
    posicionamento: posicionamentos[profile.objetivo] || posicionamentos["Construir autoridade"],
    promessa: promessas[profile.objetivo] || promessas["Construir autoridade"],
    diferencial: `Seu diferencial competitivo em ${profile.nicho} é a combinação de 4 elementos que nenhum concorrente replica: (1) Experiência prática com ${profile.produto} que gera conteúdo autêntico, não teórico. (2) Tom ${profile.tomDeVoz.toLowerCase()} calibrado para ${profile.publico}, criando uma voz única no feed. (3) Foco obsessivo em ${profile.objetivo.toLowerCase()}, enquanto outros dispersam energia em métricas de vaidade. (4) Conteúdo que segue o framework ${framework.sigla} (${framework.nome}), garantindo que cada post tenha estrutura profissional e propósito claro. Enquanto seus concorrentes postam por postar, você posta com estratégia.`,
    linhaEditorial: linhasEditoriais,
    frameworkRecomendado: framework,
    identidadeVerbal: {
      tomDescricao: `${tomInfo.abertura} ${tomInfo.estilo}`,
      frasesExemplo,
      palavrasChave: nd.vocabulario.slice(0, 8),
      evitar: palavrasEvitar[profile.tomDeVoz] || palavrasEvitar["Profissional"],
    },
    planoAcao: plano,
    analiseNicho: {
      doresPrincipais: ctx.doresAlinhadas,
      desejosPrincipais: ctx.desejosAlinhados,
      objecoesPrincipais: ctx.objecoesChave,
      subnichosSugeridos: nd.subnichos.slice(0, 5),
      tiposConteudoTop: nd.tiposConteudoTop,
    },
  };
}

function gerarFrasesExemploPorTom(p: UserProfile): string[] {
  const mapFrases: Record<string, string[]> = {
    "Profissional": [
      `Baseado na minha experiência com ${p.nicho}, posso afirmar que este método gera resultados consistentes.`,
      `A estratégia mais eficiente para ${p.publico} envolve 3 etapas claras. Vamos a elas.`,
      `Os dados mostram que ${p.publico} que aplicam esse método alcançam resultados até 3x mais rápido.`,
    ],
    "Descontraído": [
      `Bora falar sobre ${p.nicho} de um jeito simples? Senta que lá vem conteúdo bom!`,
      `Se você tivesse me perguntado isso 2 anos atrás, eu teria dado uma resposta BEM diferente...`,
      `Olha, ${p.nicho} não precisa ser complicado. Deixa eu te mostrar o caminho das pedras.`,
    ],
    "Provocador": [
      `Você realmente acha que vai ter resultado em ${p.nicho} fazendo a mesma coisa de sempre? Sério?`,
      `90% de ${p.publico} está fazendo ${p.nicho} errado. E eu vou te provar agora.`,
      `Se você ficou ofendido com esse post, provavelmente é porque ele te descreveu.`,
    ],
    "Inspirador": [
      `Eu sei que a jornada em ${p.nicho} é difícil. Mas cada passo que você dá te aproxima do resultado que merece.`,
      `Você não está atrasado. Você está exatamente onde precisa estar pra dar o próximo passo.`,
      `O que separa ${p.publico} que tem resultado dos que não têm? A decisão de continuar quando dá vontade de parar.`,
    ],
    "Educativo": [
      `Vou explicar passo a passo: ${p.nicho} funciona assim na prática...`,
      `Na prática, isso significa que ${p.publico} precisa focar em 3 ações específicas. Veja quais são:`,
      `Muita gente confunde X com Y em ${p.nicho}. Deixa eu esclarecer a diferença de forma simples.`,
    ],
    "Empático": [
      `Eu sei que ${p.nicho} pode parecer impossível às vezes. Eu também já me senti assim.`,
      `Não tem nada de errado em sentir dificuldade com ${p.nicho}. O importante é não desistir.`,
      `Se você está passando por isso, saiba: você não está sozinho. E existe saída.`,
    ],
    "Divertido": [
      `${p.nicho} é tipo academia em janeiro: todo mundo quer começar mas ninguém quer sofrer.`,
      `Se existisse um botão mágico de ${p.nicho}, eu já teria apertado 47 vezes.`,
      `Tutorial de hoje: como fazer ${p.nicho} parecer fácil quando por dentro você tá tipo... socorro.`,
    ],
    "Autoritário": [
      `Pare de inventar desculpa e comece. ${p.nicho} não espera ninguém.`,
      `O resultado em ${p.nicho} é simples: faça o que funciona, elimine o que não funciona. Ponto.`,
      `Você tem duas opções: continuar reclamando ou agir agora. Eu já fiz minha parte \u2014 agora é com você.`,
    ],
  };
  return mapFrases[p.tomDeVoz] || mapFrases["Profissional"];
}

export function generateContent(profile: UserProfile, tipo: string): ContentResult {
  const ctx = buildStrategicContext(profile);
  const nd = ctx.nichoData;
  const framework = ctx.frameworkIdeal;
  const tomInfo = TOM_ADAPTACOES[profile.tomDeVoz] || TOM_ADAPTACOES["Profissional"];

  const gancho = gerarGanchoInteligente(ctx, tipo);
  const dor = ctx.doresAlinhadas[0] || pick(nd.dores);
  const solucao = gerarSolucaoEstrategica(ctx, dor);
  const prova = gerarProvaEstrategica(ctx);
  const cta = gerarCTAEstrategico(ctx);

  const { conteudoCompleto, estruturaNome } = gerarConteudoCompleto(tipo, gancho, dor, solucao, prova, cta, profile, nd, framework, tomInfo);

  const dicas = gerarDicasAvancadas(tipo, profile, nd);
  const hashtags = getHashtags(profile.nicho, [profile.publico, profile.produto]);

  const temaInteligente = gerarTemaContextual(ctx, tipo);

  return {
    tipo,
    tema: temaInteligente,
    gancho,
    dor,
    solucao,
    prova,
    cta,
    conteudoCompleto,
    dicas,
    frameworkUsado: `${framework.sigla} — ${framework.nome}: ${ctx.anguloMarketing.nome}`,
    hashtags,
    estruturaNome,
  };
}

function gerarTemaContextual(ctx: StrategicContext, tipo: string): string {
  const { profile: p, nichoData: nd, anguloMarketing, analiseNicho } = ctx;
  const dorPrincipal = ctx.doresAlinhadas[0] || "";
  const desejoPrincipal = ctx.desejosAlinhados[0] || "";

  const temasContextuais: Record<string, string[]> = {
    Reel: [
      `Como ${p.publico} resolve ${dorPrincipal.toLowerCase()} com ${nd.vocabulario[0] || p.nicho}`,
      `O método de ${nd.vocabulario[0] || p.nicho} que gera ${desejoPrincipal.toLowerCase()}`,
      `${p.nicho} na prática: de ${dorPrincipal.toLowerCase().split(" ").slice(0, 4).join(" ")} a resultado real`,
    ],
    Carrossel: [
      `Guia prático de ${nd.vocabulario[0] || p.nicho} para ${p.publico}`,
      `Framework: como sair de "${dorPrincipal.toLowerCase().split(" ").slice(0, 5).join(" ")}" em ${p.nicho}`,
      `Os pilares de ${p.nicho} que ${p.publico} precisa dominar`,
    ],
    Story: [
      `Bastidores + diagnóstico rápido de ${p.nicho}`,
      `Enquete: desafio de ${p.nicho} para ${p.publico}`,
      `Dica prática de ${nd.vocabulario[0] || p.nicho} aplicável hoje`,
    ],
    Legenda: [
      `Reflexão estratégica sobre ${p.nicho} para ${p.publico}`,
      `A lição mais cara que aprendi sobre ${nd.vocabulario[0] || p.nicho}`,
      `Por que ${p.publico} precisa repensar ${p.nicho}`,
    ],
  };

  const opcoes = temasContextuais[tipo] || temasContextuais["Reel"];
  return opcoes[Math.floor(Math.random() * opcoes.length)];
}

function gerarSolucaoInteligente(p: UserProfile, nd: NichoData, dor: string, desejo: string): string {
  const solucoes = [
    `O caminho pra resolver "${dor.toLowerCase()}" é mais simples do que parece, mas exige método. Primeiro, mapeie exatamente o que ${p.publico} precisa ouvir neste momento \u2014 não o que você quer dizer, mas o que eles precisam entender. Segundo, entregue isso no formato que eles mais consomem. Terceiro, faça isso com consistência por 30 dias e meça os resultados. Não é sobre talento. É sobre processo.`,

    `Existem 3 passos comprovados pra sair de "${dor.toLowerCase()}" e chegar em "${desejo.toLowerCase()}": (1) Diagnóstico \u2014 entenda onde exatamente você está travado. (2) Estratégia \u2014 siga um framework que já funciona para outros ${p.publico} (pare de reinventar a roda). (3) Execução \u2014 aplique com consistência, meça resultados e ajuste a rota. ${p.produto} foi criado exatamente pra acelerar essas 3 etapas.`,

    `A verdade é que "${dor.toLowerCase()}" acontece por um motivo específico: falta de clareza no método. ${p.publico} que resolve isso tem algo em comum \u2014 eles seguem um sistema, não improvisam. Ao invés de fazer um pouco de tudo, foque no que gera 80% do resultado: entender profundamente as necessidades do seu público e entregar soluções objetivas. É exatamente isso que ensino com ${p.produto}.`,

    `Pra resolver "${dor.toLowerCase()}", você não precisa de mais informação \u2014 precisa de implementação direcionada. O que funciona: (1) Elimine tudo que não contribui diretamente para "${desejo.toLowerCase()}". (2) Foque nas 2-3 ações de maior impacto dentro de ${p.nicho}. (3) Execute todos os dias por pelo menos 21 dias seguidos antes de avaliar resultados. Simplicidade disciplinada supera complexidade desorganizada.`,
  ];
  return pick(solucoes);
}

function gerarProvaSocial(p: UserProfile, nd: NichoData): string {
  const provas = [
    `Nos últimos meses, mais de ${Math.floor(Math.random() * 400 + 200)} ${p.publico} aplicaram esse método e relataram resultados reais. Não é teoria \u2014 é prática validada.`,
    `Esse mesmo framework já gerou resultado para ${p.publico} em diversos cenários de ${p.nicho}. Os depoimentos estão nos destaques \u2014 confira você mesmo.`,
    `Quem aplica essa estratégia com consistência vê mudança nas primeiras semanas. A prova está nos resultados que compartilho regularmente aqui no perfil.`,
    `Esse conteúdo sozinho tem milhares de salvamentos por um motivo: ele funciona quando aplicado. ${p.publico} que seguem esse método confirmam.`,
    `Olha o que um ${p.publico.split(" ")[0]} me mandou ontem no direct: "Apliquei exatamente o que você ensinou e já vi diferença". Resultados falam mais que promessas.`,
  ];
  return pick(provas);
}

function gerarConteudoCompleto(
  tipo: string,
  gancho: string,
  dor: string,
  solucao: string,
  prova: string,
  cta: string,
  p: UserProfile,
  nd: NichoData,
  framework: FrameworkTemplate,
  tomInfo: { abertura: string; estilo: string; vocabulario: string }
): { conteudoCompleto: string; estruturaNome: string } {
  if (tipo === "Reel") {
    const estrutura = pick(ESTRUTURAS_REEL);
    const desejo = pick(nd.desejos);
    return {
      estruturaNome: estrutura.nome,
      conteudoCompleto: `ROTEIRO DO REEL — Estrutura: ${estrutura.nome}
Framework: ${framework.sigla} (${framework.nome})
Tom de voz: ${p.tomDeVoz}

${estrutura.estrutura
  .replace(/\[situação ruim\]/g, dor.toLowerCase())
  .replace(/\[revelacao\]/g, `existe um método comprovado pra ${p.nicho}`)
  .replace(/\[resultado\]/g, desejo.toLowerCase())
  .replace(/\[CTA\]/g, cta)
  .replace(/\[crença popular\]/g, `${p.nicho} é fácil e qualquer um faz`)
  .replace(/\[fato surpreendente\]/g, `só dá resultado com método, não com improviso`)
  .replace(/\[Dado, estudo ou experiência que comprova\]/g, prova)
  .replace(/\[situação específica do público\]/g, dor.toLowerCase())
  .replace(/\[dor intensificada\]/g, `nada do que faz em ${p.nicho} funciona de verdade`)
  .replace(/\[solu[cç][aã]o\/método\]/g, `o método que mudou tudo no meu ${p.nicho}`)
  .replace(/\[Transformação \+ CTA\]/g, `${desejo}. ${cta}`)
  .replace(/\[pergunta real da audiência\]/g, `como resolver ${dor.toLowerCase()}?`)
  .replace(/\[público\]/g, p.publico)
}

---
TEXTO NA TELA (obrigatório):
- 0-3s: "${gancho}" (fonte grande, legível)
- Ao longo: palavras-chave destacadas em cada corte
- Final: CTA em texto + falar o CTA

DIREÇÃO DE PRODUÇÃO:
- Tom ${p.tomDeVoz.toLowerCase()}: ${tomInfo.abertura}
- Duração ideal: 30-45 segundos (sweet spot do algoritmo)
- Cortes a cada 2-3 segundos para manter atenção
- Olhe direto para câmera, fale com energia
- Música de fundo em alta (volume 20-30%)
- ${ALGORITMO_INSTAGRAM.formatos_performance.Reel}`,
    };
  }

  if (tipo === "Carrossel") {
    const estrutura = pick(ESTRUTURAS_CARROSSEL);
    return {
      estruturaNome: estrutura.nome,
      conteudoCompleto: `ROTEIRO DO CARROSSEL — Estrutura: ${estrutura.nome}
Framework: ${framework.sigla} (${framework.nome})
Tom de voz: ${p.tomDeVoz}

${estrutura.estrutura.map((slide, i) => {
  let item = slide;
  item = item
    .replace(/\[publico\]/g, p.publico)
    .replace(/\[nicho\]/g, p.nicho)
    .replace(/\[tema\]/g, p.nicho);
  if (i === 0) return `${item}\nTexto: "${gancho}"`;
  if (i === 1) return `${item}\nDor abordada: "${dor}"`;
  if (i === estrutura.estrutura.length - 1) return `${item}\nCTA: "${cta}"`;
  return item;
}).join("\n\n")}

---
DIREÇÃO DE DESIGN:
- Paleta consistente com identidade visual do perfil
- Máximo 30-40 palavras por slide
- Tipografia legível: título bold 24pt+, corpo 16pt+
- Ícones ou ilustrações em cada slide pra quebrar texto
- Primeiro slide = capa irresistível (80% da decisão de passar ou não)
- Último slide = CTA visual claro com seta ou destaque
- ${ALGORITMO_INSTAGRAM.formatos_performance.Carrossel}`,
    };
  }

  if (tipo === "Story") {
    const estrutura = pick(ESTRUTURAS_STORY);
    const desejo = pick(nd.desejos);
    return {
      estruturaNome: estrutura.nome,
      conteudoCompleto: `ROTEIRO DE STORIES — Sequência: ${estrutura.nome}
Framework: ${framework.sigla}
Tom de voz: ${p.tomDeVoz}

${estrutura.stories.map((story, i) => {
  let item = story;
  if (i === 0) item += `\nGancho: "${gancho}"`;
  if (story.includes("Valor") || story.includes("Dica")) item += `\nConteúdo: ${solucao.split(".").slice(0, 2).join(".")}`;
  if (story.includes("Prova") || story.includes("Depoimento")) item += `\nConteúdo: ${prova}`;
  if (story.includes("CTA") || story.includes("Oferta")) item += `\nCTA: "${cta}"`;
  return item;
}).join("\n\n")}

---
DIREÇÃO DE PRODUÇÃO:
- Misture formatos: texto + vídeo rosto + foto + enquete
- Stickers interativos em pelo menos 2 dos stories
- Fonte legível com contraste (fundo escuro = texto claro)
- Stories com rosto aparecem pra 30% mais pessoas
- ${ALGORITMO_INSTAGRAM.formatos_performance.Story}`,
    };
  }

  const estrutura = pick(ESTRUTURAS_LEGENDA);
  const desejo = pick(nd.desejos);
  const hashtags = getHashtags(p.nicho, [p.publico, p.produto]);
  return {
    estruturaNome: estrutura.nome,
    conteudoCompleto: `LEGENDA COMPLETA — Estrutura: ${estrutura.nome}
Framework: ${framework.sigla} (${framework.nome})
Tom de voz: ${p.tomDeVoz}

${estrutura.estrutura
  .replace(/\[GANCHO[^\]]*\]/g, gancho)
  .replace(/\[descreva o problema[^\]]*\]/g, dor.toLowerCase())
  .replace(/\[agite a dor[^\]]*\]/g, `e se você não resolver, as consequências são reais`)
  .replace(/\[consequência 1\]/g, `Você continua ${dor.toLowerCase()} sem sair do lugar`)
  .replace(/\[consequência 2\]/g, `${p.publico} que resolveram isso já estão na sua frente`)
  .replace(/\[consequência 3\]/g, `Cada dia sem agir é um dia a mais no mesmo ciclo`)
  .replace(/\[Apresente a solu[cç][aã]o[^\]]*\]/g, solucao.split(".")[0])
  .replace(/\[Explique como funciona[^\]]*\]/g, solucao.split(".").slice(1, 3).join(". "))
  .replace(/\[PROVA SOCIAL[^\]]*\]/g, prova)
  .replace(/\[CTA[^\]]*\]/g, cta)
  .replace(/\[Situacao inicial[^\]]*\]/g, `Eu vivia ${dor.toLowerCase()}. Todos os dias a mesma coisa.`)
  .replace(/\[O conflito[^\]]*\]/g, `O ponto de virada veio quando percebi que estava abordando ${p.nicho} da forma errada.`)
  .replace(/\[A virada[^\]]*\]/g, `Quando mudei minha abordagem e passei a seguir um método real, tudo mudou.`)
  .replace(/\[O resultado[^\]]*\]/g, `Hoje, ${desejo.toLowerCase()}. E isso não é exclusivo meu \u2014 é replicável.`)
  .replace(/\[A lição[^\]]*\]/g, `A lição: ${p.nicho} não recompensa quem tenta mais \u2014 recompensa quem tenta CERTO.`)
  .replace(/\[Contexto breve[^\]]*\]/g, `Em ${p.nicho}, esse tema é ignorado pela maioria mas faz toda diferença.`)
  .replace(/\[Credencial sutil[^\]]*\]/g, `Falo isso com a experiência de quem já ajudou dezenas de ${p.publico} com ${p.produto}.`)
  .replace(/\[Fechamento com insight final\]/g, `Se você só puder aplicar uma coisa desse post, aplique a número 3. É a que gera mais resultado rápido.`)
  .replace(/\[Item [^\]]*\]/g, (_, i) => pick(nd.tiposConteudoTop))
  .replace(/\[Ensino[^\]]*\]/g, solucao)
  .replace(/\[Prova[^\]]*\]/g, prova)
  .replace(/\[Transição natural[^\]]*\]/g, `É exatamente por isso que criei ${p.produto}.`)
  .replace(/\[Apresentação do produto[^\]]*\]/g, `${p.produto} foi desenhado pra resolver exatamente esse problema de ${p.publico}.`)
  .replace(/\[Benefícios específicos[^\]]*\]/g, `Você vai sair de "${dor.toLowerCase()}" pra "${desejo.toLowerCase()}" de forma prática e acompanhada.`)
  .replace(/\[frase que gera curiosidade[^\]]*\]/g, gancho)
  .replace(/\[frase de impacto[^\]]*\]/g, gancho)
  .replace(/\[afirmação forte[^\]]*\]/g, gancho)
  .replace(/\[promessa específica[^\]]*\]/g, gancho)
  .replace(/\[incentivo para compartilhar[^\]]*\]/g, cta)
  .replace(/\[3-5 hashtags[^\]]*\]/g, hashtags.join(" "))
  .replace(/\[3-5 hashtags\]/g, hashtags.join(" "))
}

---
DIREÇÃO DE COPY:
- Parágrafos curtos (2-3 linhas no máximo)
- Use quebras de linha para respiro visual
- ${tomInfo.vocabulario}
- ${ALGORITMO_INSTAGRAM.formatos_performance.Legenda}`,
  };
}

function gerarDicasAvancadas(tipo: string, p: UserProfile, nd: NichoData): string[] {
  const dicasAlgoritmo = [
    `Publique nos horários de pico do seu ${p.publico}: teste 7h, 12h e 19h e veja qual performa melhor`,
    `${ALGORITMO_INSTAGRAM.sinais_ranking[1]}`,
    `Responda comentários nos primeiros 30 minutos — isso sinaliza engajamento ativo pro algoritmo`,
    `Compartilhe o post nos stories com um comentário pessoal para dar impulso inicial`,
    `Use 3-5 hashtags de nicho (10-50K posts) ao invés de hashtags gigantes (+1M) que diluem seu conteúdo`,
  ];

  const dicasPorTipo: Record<string, string[]> = {
    Reel: [
      "REGRA DOS 1.5 SEGUNDOS: o gancho precisa prender nos primeiros 1.5s ou a pessoa passa. Texto grande na tela + fala rápida.",
      "Vídeos de 30-60 segundos têm o melhor equilíbrio entre retenção e alcance no algoritmo atual.",
      "85% dos usuários assistem sem som. Texto na tela é obrigatório, não opcional.",
      "Cortes rápidos a cada 2-3 segundos mantêm a atenção e aumentam o tempo de visualização.",
      `Para ${p.nicho}: os Reels que mais viralizam são os de formato "${pick(nd.tiposConteudoTop)}" \u2014 teste esse tipo.`,
      "Publique Reels 4-5x por semana. Consistência é mais importante que perfeição.",
      "Loop: termine o Reel de um jeito que a pessoa reassista (frase que conecta com o início).",
    ],
    Carrossel: [
      "Carrosséis têm 2x mais salvamentos que outros formatos. Foque em conteúdo de REFERÊNCIA.",
      "O SEGUNDO slide é mais importante que o primeiro \u2014 é ele que decide se a pessoa continua passando.",
      "7-10 slides é o ponto ideal. Menos de 5 = pouco valor. Mais de 12 = cansativo.",
      "Inclua um CTA no último slide VISUAL (não só na legenda) \u2014 muitos não leem a legenda.",
      `Para ${p.nicho}: carrosséis de "${pick(nd.tiposConteudoTop)}" geram mais salvamentos entre ${p.publico}.`,
      "Mantenha visual consistente entre slides: mesma paleta, mesma fonte, mesmo estilo.",
      "Use bullet points e icones visuais — slides com bloco de texto performam mal.",
    ],
    Story: [
      "Stories com ROSTO aparecem pra 30% mais pessoas do que stories só com texto.",
      "Use stickers interativos em pelo menos 2 dos 5 stories — enquetes aumentam 40% o engajamento.",
      "3-7 stories por dia é o ponto ideal: menos = pouca presença, mais = a pessoa pula.",
      "O PRIMEIRO story do dia determina se a pessoa vai ver os demais. Comece com algo forte.",
      `Para ${p.nicho}: stories de bastidores e dicas rápidas são os que mais geram resposta entre ${p.publico}.`,
      "Caixa de perguntas = mina de ouro. Você descobre as dores reais E gera conteúdo a partir das respostas.",
      "Stories vencem Reels em CONEXÃO. Use pra nutrir quem já segue, não pra atrair novos.",
    ],
    Legenda: [
      "Legendas acima de 800 caracteres geram mais salvamentos. Não tenha medo de escrever.",
      "Divida em parágrafos de 2-3 linhas MAX. Bloco de texto assusta e a pessoa não lê.",
      "Comece com o gancho mais forte na PRIMEIRA LINHA \u2014 é o que aparece antes do 'ver mais'.",
      "Use '...' no final da primeira linha pra gerar curiosidade e fazer a pessoa clicar 'ver mais'.",
      `Para ${p.nicho}: legendas de storytelling pessoal conectam mais com ${p.publico} do que listas de dicas.`,
      "O CTA precisa ser UMA ação clara. Não peça pra salvar E compartilhar E comentar \u2014 escolha uma.",
      "Use espaçamento (pontos ou traços) entre seções pra facilitar a leitura no celular.",
    ],
  };

  return [...dicasAlgoritmo.slice(0, 3), ...(dicasPorTipo[tipo] || dicasPorTipo["Reel"]).slice(0, 5)];
}

export function generateSalesContent(profile: UserProfile): SalesResult[] {
  const ctx = buildStrategicContext(profile);
  const nd = ctx.nichoData;
  const results: SalesResult[] = [];

  const dor1 = ctx.doresAlinhadas[0] || pick(nd.dores);
  const dor2 = ctx.doresAlinhadas[1] || pick(nd.dores.filter(d => d !== dor1));
  const desejo1 = ctx.desejosAlinhados[0] || pick(nd.desejos);
  const objecao1 = ctx.objecoesChave[0] || pick(nd.objeções);
  const objecao2 = ctx.objecoesChave[1] || pick(nd.objeções.filter(o => o !== objecao1));

  results.push({
    tipo: "Script de DM",
    titulo: "Abertura com valor (Lead frio)",
    conteudo: `OBJETIVO: Iniciar conversa com quem interagiu no conteúdo

MENSAGEM 1 (Quebra de gelo):
"Oi! Tudo bem? Vi que você curtiu/salvou meu post sobre ${profile.nicho}. Posso te fazer uma pergunta rápida? Prometo que não vou te vender nada agora haha"

[Aguarde resposta — nunca envie a próxima sem resposta]

MENSAGEM 2 (Diagnóstico):
"Você já está trabalhando com ${profile.nicho}? Estou curiosa(o) pra saber se você já lida com ${dor1.toLowerCase()} no seu dia a dia."

[Aguarde resposta \u2014 escute genuinamente]

MENSAGEM 3 (Empatia + Ponte):
"Faz total sentido! Muitos ${profile.publico} me dizem a mesma coisa. Inclusive, eu já passei por isso também. O que me ajudou a resolver foi [resuma sua abordagem em 1 frase]. Quer que eu compartilhe como funciona?"

[Aguarde resposta]

MENSAGEM 4 (Transição natural):
"Legal! Então, criei ${profile.produto} justamente pra ajudar ${profile.publico} nessa situação. Ele te ajuda a ${desejo1.toLowerCase()} de forma prática e acompanhada. Posso te mandar mais detalhes?"

PRINCÍPIO APLICADO: Reciprocidade (Cialdini) \u2014 ${PRINCIPIOS_CIALDINI.reciprocidade}`,
  });

  results.push({
    tipo: "Script de DM",
    titulo: "Follow-up de engajamento (Lead morno)",
    conteudo: `OBJETIVO: Nutrir quem já demonstrou interesse

MENSAGEM 1 (Reconhecimento):
"Oi! Percebi que você tem interagido bastante com meu conteúdo de ${profile.nicho}. Fico feliz que está sendo útil!"

[Aguarde resposta]

MENSAGEM 2 (Pergunta estratégica):
"Me conta uma coisa: qual é o seu maior desafio com ${profile.nicho} agora? Estou preparando um conteúdo novo e quero entender o que ${profile.publico} mais precisa."

[Aguarde resposta — anote a dor específica]

MENSAGEM 3 (Dica personalizada):
"Entendi! Pra esse caso específico, eu recomendo [dica genuína baseada na resposta]. Isso já vai fazer diferença no seu dia a dia."

[Aguarde resposta]

MENSAGEM 4 (Ponte sutil):
"Se quiser ir mais a fundo, tenho ${profile.produto} que cobre exatamente isso — e mais. Mas sem pressa, vai no seu tempo. Se precisar de alguma dica, me manda mensagem."

PRINCÍPIO APLICADO: Afinidade (Cialdini) \u2014 ${PRINCIPIOS_CIALDINI.afinidade}`,
  });

  results.push({
    tipo: "Script de DM",
    titulo: "Fechamento consultivo (Lead quente)",
    conteudo: `OBJETIVO: Converter quem já demonstrou interesse real

MENSAGEM 1 (Resumo do diagnóstico):
"[Nome], pelo que você me contou, seu maior desafio é ${dor1.toLowerCase()}. E seu objetivo é ${desejo1.toLowerCase()}. Certo?"

[Confirme antes de prosseguir]

MENSAGEM 2 (Apresentação da solução):
"Perfeito! ${profile.produto} foi criado exatamente pra isso. Em resumo:
- Resolve: ${dor1.toLowerCase()}
- Entrega: ${desejo1.toLowerCase()}
- Investimento: ${profile.ticketMedio}
- Garantia: 7 dias pra testar sem risco"

MENSAGEM 3 (Quebra de objeção antecipada):
"Sei que você pode estar pensando '${objecao1.toLowerCase()}'. É normal. Mas o que diferencia ${profile.produto} é [argumento específico que quebra a objeção]. Vários ${profile.publico} tinham a mesma dúvida e hoje são os que mais indicam."

MENSAGEM 4 (Urgência real):
"Estou com uma condição especial essa semana pra quem entrar agora: [bônus ou desconto real]. Quer que eu te mande o link?"

PRINCÍPIOS APLICADOS:
- Compromisso: ${PRINCIPIOS_CIALDINI.compromisso}
- Escassez: ${PRINCIPIOS_CIALDINI.escassez}`,
  });

  results.push({
    tipo: "Script de DM",
    titulo: "Quebra de objeções (Respostas prontas)",
    conteudo: `OBJEÇÃO: "${objecao1}"
RESPOSTA: "Entendo completamente. Muitos ${profile.publico} sentiam o mesmo antes de começar. O que descobriram é que [argumento que neutraliza]. Na verdade, ${profile.produto} foi desenhado justamente considerando essa realidade."

OBJEÇÃO: "${objecao2}"
RESPOSTA: "Faz sentido pensar assim. Mas deixa eu te mostrar por outro ângulo: [reframe da objeção]. O custo de NÃO resolver ${dor1.toLowerCase()} é muito maior a longo prazo."

OBJEÇÃO: "Preciso pensar"
RESPOSTA: "Claro! Sem pressa nenhuma. Só pra te dar todas as informações: a condição especial de hoje é [detalhe da oferta]. Se decidir, me manda mensagem. Se não, tudo bem também \u2014 continuo compartilhando conteúdo gratuito por aqui."

OBJEÇÃO: "Está caro"
RESPOSTA: "Entendo! Vamos colocar em perspectiva: ${profile.ticketMedio} dividido por 30 dias dá [valor/dia]. E o resultado que ${profile.publico} alcança compensa muitas vezes esse investimento. Além disso, você tem 7 dias de garantia total."

TÉCNICA: Nunca confronte a objeção. Valide (''entendo''), reframe e apresente prova.`,
  });

  results.push({
    tipo: "Sequência de lançamento (7 dias)",
    titulo: "Campanha completa de vendas",
    conteudo: `DIA 1 \u2014 ATIVAÇÃO DA DOR
Formato: Story com enquete
Conteúdo: "Você sofre com ${dor1.toLowerCase()}?" (Sim/Não)
Objetivo: Coletar dados + ativar consciência do problema
Gatilho: Prova social ("X% das pessoas marcou SIM")

DIA 2 \u2014 AUTORIDADE
Formato: Carrossel educativo (8 slides)
Conteúdo: "3 passos pra resolver ${dor1.toLowerCase()}" (entregue valor real)
Objetivo: Provar que você sabe do que está falando
Gatilho: Autoridade ("${PRINCIPIOS_CIALDINI.autoridade}")

DIA 3 \u2014 PROVA SOCIAL
Formato: Story com prints de resultados
Conteúdo: Depoimentos reais de ${profile.publico} que usaram ${profile.produto}
Objetivo: Mostrar que funciona para pessoas como elas
Gatilho: Prova social + Pertencimento

DIA 4 \u2014 ANTECIPAÇÃO
Formato: Reel com bastidores
Conteúdo: "Amanhã vou abrir algo especial pra quem quer ${desejo1.toLowerCase()}"
Objetivo: Criar expectativa e desejo
Gatilho: Antecipação + Novidade

DIA 5 \u2014 ABERTURA DE VENDAS
Formato: Reel + Stories + Legenda completa
Conteúdo: Apresentação oficial de ${profile.produto}
Inclua: Benefícios, preço, garantia, bônus, depoimentos, CTA
Gatilho: Novidade + Escassez ("primeiros X ganham bônus")

DIA 6 \u2014 QUEBRA DE OBJEÇÕES
Formato: Stories respondendo as perguntas mais frequentes
Conteúdo: FAQ real + prints de dúvidas respondidas
Objetivo: Eliminar barreiras de compra
Gatilho: Compromisso ("quem perguntou já está considerando")

DIA 7 \u2014 URGÊNCIA FINAL
Formato: Stories ao longo do dia + Reel final
Conteúdo: "Último dia com [condição especial]. Amanhã o preço muda."
Objetivo: Conversão final dos indecisos
Gatilho: Escassez REAL ("${PRINCIPIOS_CIALDINI.escassez}")`,
  });

  results.push({
    tipo: "Oferta irresistível",
    titulo: `Estrutura de oferta para ${profile.produto}`,
    conteudo: `HEADLINE:
"${profile.publico}: de '${dor1.toLowerCase()}' para '${desejo1.toLowerCase()}' com um método testado e aprovado"

SUBHEADLINE:
Chega de ${dor2.toLowerCase()}. ${profile.produto} é o caminho mais rápido e seguro pra ${profile.publico} que quer resultado real em ${profile.nicho}.

A TRANSFORMAÇÃO:
ANTES: ${dor1}
DEPOIS: ${desejo1}

O QUE ESTÁ INCLUSO:
1. Acesso completo a ${profile.produto}
2. Suporte dedicado pra ${profile.publico}
3. Comunidade exclusiva de ${profile.publico}
4. BÔNUS 1: [material complementar de ${profile.nicho}]
5. BÔNUS 2: [sessão/aula extra sobre tema específico]
6. BÔNUS 3: [template/ferramenta prática]
7. Garantia incondicional de 7 dias (risco ZERO)

ANCORAGEM DE PREÇO:
"Tudo isso junto valeria facilmente 3x mais. Mas você não vai pagar isso."
"O investimento é de apenas ${profile.ticketMedio}"
"Isso dá menos de R$ ${Math.ceil(parseFloat(profile.ticketMedio.replace(/[^\d,]/g, "").replace(",", ".")) / 30 || 10)}/dia"

GATILHOS APLICADOS:
- Escassez: ${pick(GATILHOS_MENTAIS.escassez).replace(/\{n\}/g, String(Math.floor(Math.random() * 30 + 20)))}
- Urgencia: ${pick(GATILHOS_MENTAIS.urgência).replace(/\{prazo\}/g, "domingo").replace(/\{bonus\}/g, "bonus exclusivo")}
- Prova: ${fillAll(pick(GATILHOS_MENTAIS.prova_social), profile, nd)}
- Pertencimento: ${fillAll(pick(GATILHOS_MENTAIS.pertencimento), profile, nd)}

CTA FINAL:
"Quero começar agora \u2014 [link direto]"
Alternativa: "Me manda OI no direct que te passo todos os detalhes"`,
  });

  results.push({
    tipo: "Campanha de reengajamento",
    titulo: "Recuperação de leads frios (3 toques)",
    conteudo: `CONTEXTO: Para leads que demonstraram interesse mas não compraram

TOQUE 1 (Dia 1 — Valor puro, zero venda):
"Oi [Nome]! Tudo bem? Faz um tempo que a gente conversou sobre ${profile.nicho}. Preparei um conteúdo novo que pode te ajudar com [tema relevante]. Quer que eu compartilhe?"

[Se respondeu, envie um conteúdo genuinamente útil. NÃO venda.]

TOQUE 2 (Dia 4 — Prova social):
"[Nome], queria compartilhar algo legal: [resultado recente de um cliente]. Lembrei de você porque sua situação era parecida. Ainda está buscando ${desejo1.toLowerCase()}?"

[Se respondeu com interesse, faça 1-2 perguntas pra entender o momento atual]

TOQUE 3 (Dia 7 — Oferta com contexto):
"[Nome], sei que a gente já conversou e talvez não fosse o momento certo. Respeito totalmente. Só queria avisar que essa semana tenho uma condição especial em ${profile.produto} que pode fazer sentido pra você agora. Quer saber mais ou prefere que eu não mande mais sobre isso?"

PRINCÍPIOS:
- Respeite o NÃO. Se a pessoa não responder aos 3 toques, encerre sem insistir.
- Cada toque deve ter VALOR, não só venda.
- O objetivo é reabrir a conversa, não forçar uma venda.
- Tom ${profile.tomDeVoz.toLowerCase()} em todas as mensagens.`,
  });

  return results;
}

export function generateCalendar(profile: UserProfile): CalendarDay[] {
  const ctx = buildStrategicContext(profile);
  const nd = ctx.nichoData;
  const calendar: CalendarDay[] = [];
  const categorias: Array<"autoridade" | "conexao" | "venda" | "prova"> = [
    "autoridade", "conexao", "venda", "prova",
  ];

  const distribuicao: Record<string, number[]> = {
    "Aumentar vendas": [0, 0, 0, 1, 2, 0, 1, 0, 3, 0, 1, 0, 0, 2, 0, 1, 3, 0, 0, 1, 0, 2, 0, 0, 1, 3, 0, 2, 2, 2],
    "Construir autoridade": [0, 0, 1, 0, 0, 3, 0, 0, 1, 0, 0, 3, 0, 0, 1, 0, 0, 3, 0, 0, 1, 0, 0, 3, 0, 0, 1, 0, 0, 3],
    "Crescer seguidores": [0, 1, 0, 0, 1, 0, 3, 0, 0, 1, 0, 0, 1, 0, 3, 0, 0, 1, 0, 0, 1, 0, 3, 0, 0, 1, 0, 0, 1, 3],
    "Engajamento": [1, 0, 1, 0, 3, 1, 0, 1, 0, 3, 1, 0, 1, 0, 3, 1, 0, 1, 0, 3, 1, 0, 1, 0, 3, 1, 0, 1, 0, 3],
    "Lançar produto": [0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 3, 3, 0, 0, 1, 0, 3, 3, 0, 2, 2, 2, 2, 2, 2, 2, 2, 2],
    "Gerar leads": [0, 0, 1, 0, 0, 2, 0, 0, 1, 0, 0, 2, 0, 0, 1, 0, 0, 2, 0, 0, 1, 0, 0, 2, 0, 0, 1, 0, 0, 2],
  };

  const dist = distribuicao[profile.objetivo] || [0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1];

  const tiposPorCategoria: Record<string, string[]> = {
    autoridade: ["Reel", "Carrossel", "Legenda", "Carrossel", "Reel"],
    conexao: ["Story", "Reel", "Legenda", "Story", "Reel"],
    venda: ["Reel", "Story", "Carrossel", "Story", "Reel"],
    prova: ["Carrossel", "Story", "Reel", "Legenda", "Story"],
  };

  const dorPrincipal = ctx.doresAlinhadas[0] || "";
  const desejoPrincipal = ctx.desejosAlinhados[0] || "";
  const vocTecnico = nd.vocabulario[0] || profile.nicho;

  const temasAutoridade = [
    `${pick(nd.tiposConteudoTop)}: guia prático de ${vocTecnico} para ${profile.publico}`,
    `Os erros que impedem ${profile.publico} de ${desejoPrincipal.toLowerCase()}`,
    `Meu método de ${vocTecnico} em 3 passos aplicáveis`,
    `Mitos e verdades sobre ${profile.nicho} que custam resultado`,
    `${vocTecnico} explicado de forma prática para ${profile.publico}`,
    `O que mudou em ${profile.nicho} e como ${profile.publico} deve se adaptar`,
    `Checklist completa de ${vocTecnico} para quem quer ${desejoPrincipal.toLowerCase()}`,
    `A diferença entre ${profile.publico} que tem resultado e os que não têm`,
    `Comparativo: o que funciona vs o que desperdiça tempo em ${profile.nicho}`,
    `Tutorial: como aplicar ${vocTecnico} para resolver ${dorPrincipal.toLowerCase().split(" ").slice(0, 4).join(" ")}`,
  ];

  const temasConexao = [
    `Minha história com ${profile.nicho}: o que me trouxe até aqui`,
    `O dia em que quase desisti de ${profile.nicho} e o que me fez continuar`,
    `Bastidores: como é minha rotina real com ${vocTecnico}`,
    `O que ninguém te conta sobre ${dorPrincipal.toLowerCase().split(" ").slice(0, 4).join(" ")}`,
    `Perguntas reais de ${profile.publico}: respondendo sem filtro`,
    `3 lições que ${profile.nicho} me ensinou da forma mais difícil`,
    `Meus maiores erros em ${vocTecnico} e quanto me custaram`,
    `A razão real por que trabalho com ${profile.nicho}`,
    `Um dia na minha vida aplicando ${vocTecnico} na prática`,
    `Mensagem honesta para ${profile.publico} que está começando agora`,
  ];

  const temasVenda = [
    `Como ${profile.produto} resolve ${dorPrincipal.toLowerCase()}`,
    `${profile.publico}: o caminho de ${dorPrincipal.toLowerCase().split(" ").slice(0, 3).join(" ")} até ${desejoPrincipal.toLowerCase()}`,
    `FAQ: as dúvidas reais de ${profile.publico} sobre ${profile.produto}`,
    `Antes e depois: resultado real aplicando ${vocTecnico} com ${profile.produto}`,
    `Condição especial: ${profile.produto} para quem agir essa semana`,
    `O que diferencia ${profile.produto} de tudo que ${profile.publico} já tentou`,
    `Depoimento: o que aconteceu quando ${profile.publico} aplicou o método`,
    `Últimas vagas: ${profile.produto} com bônus exclusivo`,
  ];

  const temasProva = [
    `Resultado real: como ${profile.publico} saiu de ${dorPrincipal.toLowerCase().split(" ").slice(0, 3).join(" ")}`,
    `Feedback direto: o que ${profile.publico} diz sobre ${profile.produto}`,
    `Números reais: métricas de ${vocTecnico} dos últimos 90 dias`,
    `Caso de sucesso: a transformação de um ${profile.publico.split(" ")[0]} com ${vocTecnico}`,
    `Antes e depois: a evolução comprovada aplicando o método`,
    `Depoimento em vídeo: experiência real com ${profile.produto}`,
    `Os resultados que ${profile.publico} estão alcançando com ${vocTecnico}`,
  ];

  const temasPorCat: Record<string, string[]> = {
    autoridade: temasAutoridade,
    conexao: temasConexao,
    venda: temasVenda,
    prova: temasProva,
  };

  const ganchosPorCat: Record<string, string[]> = {
    autoridade: [
      `Esse conteúdo de ${vocTecnico} vale mais que curso pago`,
      `${profile.publico}: aplica isso hoje e me conta o resultado`,
      `O erro em ${vocTecnico} que custa caro e quase ninguém percebe`,
      `Faça isso ANTES de qualquer outra coisa em ${profile.nicho}`,
      `O que eu queria que alguém tivesse me ensinado sobre ${vocTecnico}`,
    ],
    conexao: [
      `Preciso ser honesto sobre o que aconteceu no meu ${profile.nicho}`,
      `Essa parte da minha jornada eu nunca contei publicamente`,
      `${profile.publico}: o que vocês querem saber? Me pergunta`,
      `Essa lição de ${vocTecnico} me custou caro mas mudou tudo`,
      `Gratidão por ${profile.publico} que acompanham essa jornada`,
    ],
    venda: [
      `${profile.publico}: o momento de resolver ${dorPrincipal.toLowerCase().split(" ").slice(0, 3).join(" ")} é agora`,
      `De ${dorPrincipal.toLowerCase().split(" ").slice(0, 3).join(" ")} para ${desejoPrincipal.toLowerCase()} com ${profile.produto}`,
      `Essa condição para ${profile.produto} tem prazo`,
      `${profile.publico}: ${profile.produto} foi construído pra você`,
      `Últimas vagas com bônus de ${vocTecnico}`,
    ],
    prova: [
      `Os resultados de ${profile.publico} com ${vocTecnico} falam sozinhos`,
      `Olha o que aconteceu quando aplicou ${vocTecnico} com método`,
      `Não é sorte. É ${vocTecnico} aplicado com estratégia.`,
      `De cético a resultado: mais um caso real de ${profile.publico}`,
      `Os números de ${vocTecnico} não mentem`,
    ],
  };

  const frameworksPorCat: Record<string, string[]> = {
    autoridade: ["Educativo", "Framework/Método", "Mitos e Verdades"],
    conexao: ["Storytelling", "Bastidores", "Q&A"],
    venda: ["AIDA", "PAS", "Oferta"],
    prova: ["Antes-Depois-Ponte", "Depoimento", "Estudo de caso"],
  };

  const objetivosPorCat: Record<string, string[]> = {
    autoridade: ["Demonstrar expertise", "Gerar salvamentos", "Construir confiança"],
    conexao: ["Humanizar a marca", "Gerar DMs", "Aumentar retenção"],
    venda: ["Converter seguidores", "Gerar cliques", "Fechar vendas"],
    prova: ["Validar o método", "Quebrar objeções", "Gerar compartilhamentos"],
  };

  for (let dia = 1; dia <= 30; dia++) {
    const catIndex = dist[dia - 1] !== undefined ? dist[dia - 1] : (dia - 1) % 4;
    const categoria = categorias[catIndex];
    const tipos = tiposPorCategoria[categoria];
    const temas = temasPorCat[categoria];
    const ganchosCategoria = ganchosPorCat[categoria];
    const frameworks = frameworksPorCat[categoria];
    const objetivos = objetivosPorCat[categoria];

    const tipo = tipos[(dia - 1) % tipos.length];
    const tema = temas[(dia - 1) % temas.length];
    const ganchoTexto = ganchosCategoria[(dia - 1) % ganchosCategoria.length];
    const fw = frameworks[(dia - 1) % frameworks.length];
    const obj = objetivos[(dia - 1) % objetivos.length];

    calendar.push({
      dia,
      categoria,
      tipo,
      tema,
      gancho: ganchoTexto,
      resumo: `${tipo} de ${categoria}: "${tema}"`,
      framework: fw,
      objetivo: obj,
    });
  }

  return calendar;
}

export interface BioResult {
  bio: string;
  alternativas: string[];
  cta: string;
  palavrasChave: string[];
}

export function generateBio(profile: UserProfile): BioResult {
  const nd = getNichoData(profile.nicho);

  const linhasBio: string[][] = [
    [
      `Ajudo ${profile.publico} a ${pick(nd.desejos).toLowerCase()}`,
      `${profile.nicho} | ${profile.produto}`,
      `Resultados reais, sem promessa vazia`,
    ],
    [
      `Especialista em ${profile.nicho}`,
      `+${Math.floor(Math.random() * 500 + 100)} ${profile.publico} transformados`,
      `${profile.produto} que gera resultado`,
    ],
    [
      `${profile.nicho} descomplicado para ${profile.publico}`,
      `Método próprio com resultados comprovados`,
      `Conheça ${profile.produto}`,
    ],
    [
      `De ${pick(nd.dores).toLowerCase()} a ${pick(nd.desejos).toLowerCase()}`,
      `Conteúdo diário sobre ${profile.nicho}`,
      `${profile.produto} | Link abaixo`,
    ],
    [
      `${profile.nicho} | Estrategista`,
      `Transformo ${profile.publico} em especialistas`,
      `Salva, aplica e me conta o resultado`,
    ],
  ];

  const ctasBio = [
    `Baixe o guia gratuito`,
    `Agende sua consultoria`,
    `Conheça ${profile.produto}`,
    `Link para material exclusivo`,
    `Comece sua transformação`,
    `Acesse o método completo`,
  ];

  const principal = pick(linhasBio);
  const alternativas = linhasBio
    .filter(b => b !== principal)
    .slice(0, 3)
    .map(lines => lines.join("\n"));

  return {
    bio: principal.join("\n"),
    alternativas,
    cta: pick(ctasBio),
    palavrasChave: nd.vocabulario.slice(0, 6),
  };
}

export interface ContentScore {
  total: number;
  gancho: number;
  estrutura: number;
  cta: number;
  hashtags: number;
  legibilidade: number;
  dicas: string[];
}

export function scoreContent(content: ContentResult): ContentScore {
  let ganchoScore = 50;
  const g = content.gancho.toLowerCase();
  if (g.includes("voce") || g.includes("seu") || g.includes("sua")) ganchoScore += 10;
  if (g.length > 15 && g.length < 100) ganchoScore += 10;
  if (g.includes("?") || g.includes("!")) ganchoScore += 5;
  if (g.includes("como") || g.includes("por que") || g.includes("segredo") || g.includes("erro")) ganchoScore += 10;
  if (/\d/.test(g)) ganchoScore += 10;
  if (g.includes("nao") || g.includes("nunca") || g.includes("pare") || g.includes("para")) ganchoScore += 5;
  ganchoScore = Math.min(100, ganchoScore);

  let estruturaScore = 50;
  if (content.dor && content.dor.length > 20) estruturaScore += 15;
  if (content.solucao && content.solucao.length > 20) estruturaScore += 15;
  if (content.prova && content.prova.length > 10) estruturaScore += 10;
  if (content.conteudoCompleto && content.conteudoCompleto.length > 100) estruturaScore += 10;
  estruturaScore = Math.min(100, estruturaScore);

  let ctaScore = 50;
  const cta = content.cta.toLowerCase();
  if (cta.includes("comenta") || cta.includes("salva") || cta.includes("compartilha")) ctaScore += 15;
  if (cta.includes("link") || cta.includes("bio") || cta.includes("dm") || cta.includes("direct")) ctaScore += 10;
  if (cta.length > 15 && cta.length < 120) ctaScore += 10;
  if (cta.includes("!") || cta.includes("agora") || cta.includes("hoje")) ctaScore += 10;
  ctaScore = Math.min(100, ctaScore);

  let hashScore = 50;
  const hLen = content.hashtags?.length || 0;
  if (hLen >= 5 && hLen <= 15) hashScore += 30;
  else if (hLen >= 3) hashScore += 15;
  if (hLen > 0) hashScore += 10;
  hashScore = Math.min(100, hashScore);

  let legScore = 60;
  const cc = content.conteudoCompleto || "";
  const sentences = cc.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const avgLen = sentences.length > 0 ? cc.length / sentences.length : 0;
  if (avgLen > 10 && avgLen < 80) legScore += 20;
  if (cc.length > 50 && cc.length < 2000) legScore += 10;
  if (cc.includes("\n")) legScore += 10;
  legScore = Math.min(100, legScore);

  const total = Math.round(
    ganchoScore * 0.3 + estruturaScore * 0.25 + ctaScore * 0.2 + hashScore * 0.1 + legScore * 0.15
  );

  const dicas: string[] = [];
  if (ganchoScore < 70) dicas.push("Melhore o gancho: use números, perguntas ou palavras de urgência.");
  if (estruturaScore < 70) dicas.push("Desenvolva mais a dor e a solução para criar conexão emocional.");
  if (ctaScore < 70) dicas.push("CTA mais claro: diga exatamente o que você quer que a pessoa faça.");
  if (hashScore < 60) dicas.push("Use entre 5-15 hashtags misturando nicho + volume médio.");
  if (legScore < 70) dicas.push("Quebre o texto em frases mais curtas e use parágrafos.");
  if (total >= 85) dicas.push("Conteúdo excelente! Publique com confiança.");
  if (total >= 70 && total < 85) dicas.push("Bom conteúdo. Pequenos ajustes podem elevar o resultado.");

  return {
    total,
    gancho: ganchoScore,
    estrutura: estruturaScore,
    cta: ctaScore,
    hashtags: hashScore,
    legibilidade: legScore,
    dicas,
  };
}

export interface RepurposeResult {
  original: string;
  sugestoes: { tipo: string; descricao: string; gancho: string }[];
}

export function repurposeContent(content: ContentResult, profile: UserProfile): RepurposeResult {
  const nd = getNichoData(profile.nicho);
  const sugestoes: { tipo: string; descricao: string; gancho: string }[] = [];

  if (content.tipo !== "Reel") {
    sugestoes.push({
      tipo: "Reel",
      descricao: `Transforme o ponto principal em um Reel de 30-45 segundos. Comece com "${content.gancho}" falando direto pra câmera. Entregue a solução em 3 pontos rápidos. Feche com CTA.`,
      gancho: `"${content.gancho}" — agora em formato rápido e direto.`,
    });
  }

  if (content.tipo !== "Carrossel") {
    sugestoes.push({
      tipo: "Carrossel",
      descricao: `Expanda o conteúdo em 7-8 slides: Slide 1 (gancho), Slides 2-6 (cada ponto detalhado com visual), Slide 7 (resumo), Slide 8 (CTA). Inclua dados e exemplos em cada slide.`,
      gancho: `Salva esse carrossel: tudo que você precisa saber sobre "${content.tema}".`,
    });
  }

  if (content.tipo !== "Story") {
    sugestoes.push({
      tipo: "Story (sequência de 5)",
      descricao: `Story 1: Enquete sobre o tema. Story 2: Revelação do problema. Story 3: A solução. Story 4: Prova/exemplo. Story 5: CTA com link ou caixa de perguntas.`,
      gancho: `Me responde: você já passou por isso em ${profile.nicho}?`,
    });
  }

  if (content.tipo !== "Legenda") {
    sugestoes.push({
      tipo: "Legenda longa",
      descricao: `Transforme em storytelling pessoal: comece com uma história sobre o problema, conte a virada, entregue a lição e feche com reflexão + CTA para comentários.`,
      gancho: `Há um tempo atrás eu também achava que "${pick(nd.dores).toLowerCase()}" era normal. Até que...`,
    });
  }

  sugestoes.push({
    tipo: "Thread de Stories (educativo)",
    descricao: `Transforme em mini-aula nos Stories: 8-10 stories com texto + gráficos simples. Comece com pergunta, desenvolva cada ponto em 1 story, feche com quiz ou enquete.`,
    gancho: `Aula rápida sobre ${content.tema}. Pronto pra aprender?`,
  });

  return {
    original: content.tipo,
    sugestoes,
  };
}

export interface InsightsNicho {
  analise: AnalisePost;
  postsReferencia: PostDeSucesso[];
  recomendacoes: string[];
  melhoresHorarios: string[];
  formatosRecomendados: string[];
}

export function getInsightsDoNicho(profile: UserProfile): InsightsNicho {
  const ctx = buildStrategicContext(profile);
  const analise = ctx.analiseNicho;
  const postsRef = ctx.postsReferencia.slice(0, 3);

  const recomendacoes: string[] = [];

  recomendacoes.push(`ESTRATÉGIA: Ângulo "${ctx.anguloMarketing.nome}" \u2014 ${ctx.anguloMarketing.descricao}. Abordagem: ${ctx.anguloMarketing.abordagem}`);

  if (analise.taxaEngajamento > 7) {
    recomendacoes.push(`ENGAJAMENTO ALTO (${analise.taxaEngajamento}%): Aposte em conteúdo que gera debate e posicionamento. Tom ${profile.tomDeVoz} combinado com perguntas provocativas.`);
  } else {
    recomendacoes.push(`ENGAJAMENTO (${analise.taxaEngajamento}%): Foque em conteúdo salvável (checklists, frameworks, tutoriais) usando ${ctx.nichoData.vocabulario.slice(0, 3).join(", ")} para aumentar relevância.`);
  }

  recomendacoes.push(`FORMATO TOP: ${analise.melhorTipo} performa melhor no seu nicho. Priorize ${analise.melhorTipo} com framework ${ctx.frameworkIdeal.sigla} (${ctx.frameworkIdeal.nome}).`);
  recomendacoes.push(`TOM CALIBRADO: ${analise.sentimentoMaisEficaz} combinado com ${ctx.tomCalibrado.emocaoDominante}. ${ctx.tomCalibrado.estiloDeFala}`);

  if (analise.mediaSalvamentos > 5000) {
    recomendacoes.push(`SALVAMENTOS ALTOS: Conteúdo tutorial e checklist viraliza nesse nicho. Crie mais Carrosséis educativos de ${ctx.nichoData.vocabulario[0] || profile.nicho}.`);
  }

  recomendacoes.push(`PRINCÍPIO CIALDINI: ${ctx.principioCialdini}`);

  const melhoresHorarios = [
    analise.melhorHorario,
    "Segunda 7h (audiência ativa no começo da semana)",
    "Terça/Quarta 12h (horário de almoço = pico de scroll)",
    "Quinta 19h (relaxamento pós-trabalho)",
    "Sábado 10h (consumo de conteúdo no fim de semana)",
  ];

  const formatosRecomendados = [
    `${analise.melhorTipo} (formato top do nicho)`,
    "Carrossel educativo (alto salvamento)",
    "Story com enquete (alto engajamento direto)",
    "Reel curto 30s (alcance máximo)",
    "Legenda storytelling (conexão profunda)",
  ];

  return {
    analise,
    postsReferencia: postsRef,
    recomendacoes,
    melhoresHorarios,
    formatosRecomendados,
  };
}

export interface HashtagStrategy {
  grupo1_nicho: string[];
  grupo2_medio: string[];
  grupo3_amplo: string[];
  grupo4_engajamento: string[];
  sugestaoUso: string;
}

export function generateHashtagStrategy(profile: UserProfile): HashtagStrategy {
  const hashtags = getHashtags(profile.nicho, []);
  const nd = getNichoData(profile.nicho);

  const nichoTags = hashtags.slice(0, 5);

  const medioVolume = [
    `#${profile.nicho.toLowerCase().replace(/[^a-z]/g, "")}`,
    `#dicasde${profile.nicho.toLowerCase().replace(/[^a-z]/g, "").slice(0, 8)}`,
    ...nd.subnichos.slice(0, 3).map(s => `#${s.toLowerCase().replace(/[^a-z0-9]/g, "")}`),
  ];

  const amplo = [
    "#empreendedorismo",
    "#negócios",
    "#dicas",
    "#aprendizado",
    "#brasil",
    "#motivação",
    "#sucesso",
  ];

  const engajamento = [
    "#salveesspost",
    "#compartilhe",
    "#marquealguém",
    "#dicadodia",
    "#vocsabia",
    "#aprenda",
  ];

  return {
    grupo1_nicho: nichoTags,
    grupo2_medio: medioVolume,
    grupo3_amplo: amplo.slice(0, 4),
    grupo4_engajamento: engajamento.slice(0, 3),
    sugestaoUso: `Use 3-5 do Grupo 1 (nicho), 2-3 do Grupo 2 (medio), 2-3 do Grupo 3 (amplo) e 1-2 do Grupo 4 (engajamento). Total ideal: 8-12 hashtags por post. Alterne entre posts para evitar shadowban.`,
  };
}

export function generateFunnel(profile: UserProfile) {
  const ctx = buildStrategicContext(profile);
  const nd = ctx.nichoData;
  const tomInfo = TOM_ADAPTACOES[profile.tomDeVoz] || TOM_ADAPTACOES["Profissional"];

  return {
    funil: {
      topo: {
        objetivo: `Atrair ${profile.publico} com conteudo viral e educativo sobre ${profile.nicho}`,
        estrategia: `Criar conteudo de alto valor que resolve dores imediatas de ${profile.publico}. Foco em alcance, compartilhamento e salvamentos. Usar ganchos de pattern interrupt e curiosity gap. Zero mencao a ${profile.produto} — 100% valor puro que gera reciprocidade.`,
        conteudos: [
          { tipo: "Reel", tema: `${nd.dores[0] || "Maior erro"} que ${profile.publico} comete em ${profile.nicho}`, gancho: gerarGanchoInteligente(ctx), objetivo: "Viralizar e atrair publico frio", cta: "Salve para consultar depois" },
          { tipo: "Carrossel", tema: `5 passos para ${nd.desejos[0] || "resultado"} em ${profile.nicho}`, gancho: `O passo 3 muda tudo sobre ${profile.nicho}`, objetivo: "Gerar salvamentos e autoridade", cta: "Compartilhe com quem precisa" },
          { tipo: "Reel", tema: `A verdade que ninguem fala sobre ${profile.nicho}`, gancho: `Pare de scrollar. Isso pode mudar seu ${profile.nicho} hoje.`, objetivo: "Pattern interrupt para atracao massiva", cta: "Siga para mais conteudo como esse" },
        ],
        metricas: ["Alcance e impressoes", "Novos seguidores por semana", "Taxa de compartilhamento"],
      },
      meio: {
        objetivo: `Nutrir e construir confianca com ${profile.publico} interessados`,
        estrategia: `Aprofundar o relacionamento com conteudo educativo, bastidores e prova social. Demonstrar expertise real em ${profile.nicho} e posicionar ${profile.produto} como solucao natural. Usar reciprocidade e autoridade como gatilhos principais.`,
        conteudos: [
          { tipo: "Carrossel", tema: `Como escolher o melhor ${profile.produto} para sua situacao`, gancho: `Antes de investir em ${profile.nicho}, leia isso`, objetivo: "Educar e posicionar como guia", cta: "Envie DM com 'QUERO' para saber mais" },
          { tipo: "Story", tema: `Bastidores do meu trabalho com ${profile.produto}`, gancho: "Vou te mostrar algo que nunca mostrei...", objetivo: "Humanizar e criar conexao", cta: "Responda essa enquete" },
          { tipo: "Reel", tema: `Resultado real de ${profile.publico} com ${profile.produto}`, gancho: gerarProvaEstrategica(ctx), objetivo: "Prova social que gera confianca", cta: "Quer o mesmo resultado? Link na bio" },
        ],
        sequenciaEmail: [
          { dia: 1, assunto: `O erro #1 que ${profile.publico} comete`, corpo: `Email educativo sobre ${nd.dores[0] || "o maior desafio"}. Entregar valor real e posicionar como especialista.`, objetivo: "Abrir loop e criar interesse" },
          { dia: 3, assunto: `Como ${profile.publico} esta resolvendo ${nd.dores[0] || "esse problema"}`, corpo: `Case de sucesso com resultado concreto. Mostrar transformacao real.`, objetivo: "Prova social e desejo" },
          { dia: 5, assunto: `Convite especial para ${profile.publico}`, corpo: `Apresentacao suave de ${profile.produto} como solucao natural para o problema discutido.`, objetivo: "Transicao para oferta" },
        ],
        metricas: ["Salvamentos por post", "DMs recebidas por semana", "Taxa de retorno ao perfil"],
      },
      fundo: {
        objetivo: `Converter ${profile.publico} aquecidos em clientes de ${profile.produto}`,
        estrategia: `Apresentar oferta irresistivel com escassez real, prova social massiva e quebra de objecoes. Usar aversao a perda, ancoragem de preco e garantia para eliminar risco percebido. CTA claro e direto.`,
        oferta: {
          headline: `Transforme seu ${profile.nicho} com ${profile.produto}`,
          subheadline: `O metodo que ${profile.publico} esta usando para ${(nd.desejos || [])[0] || "alcançar resultados"}`,
          beneficios: (nd.desejos || []).slice(0, 5).map(d => d),
          objecoes: (nd.objeções || []).slice(0, 3).map((obj, i) => ({
            objecao: obj,
            resposta: `${["O investimento se paga quando voce", "Funciona mesmo que voce", "A garantia elimina todo o risco porque"][i % 3]} ${(nd.desejos || [])[i] || "alcanca o resultado desejado"}`,
          })),
          garantia: `Garantia incondicional de 7 dias. Se nao ver resultado com ${profile.produto}, devolvemos 100% do valor.`,
          urgencia: `Vagas limitadas para garantir atendimento de qualidade a cada ${profile.publico.split(" ")[0] || "pessoa"}`,
          preco: `Investimento: ${profile.ticketMedio} (parcele em ate 12x)`,
        },
        metricas: ["Taxa de conversao", "Custo por aquisicao (CPA)", "Receita gerada"],
      },
    },
    scriptsWhatsApp: [
      {
        cenario: "Lead frio",
        titulo: "Primeiro contato com valor",
        mensagens: [
          `Oi! Vi que voce se interessa por ${profile.nicho}. Posso te mandar um material exclusivo que preparei?`,
          `Esse material ajudou +100 ${profile.publico} a ${nd.desejos[0] || "melhorar seus resultados"}. E gratuito.`,
          `Ah, e se tiver qualquer duvida sobre ${profile.nicho}, pode me perguntar aqui. Eu respondo tudo pessoalmente.`,
        ],
      },
      {
        cenario: "Lead morno",
        titulo: "Aprofundamento e qualificacao",
        mensagens: [
          `E ai, conseguiu ver o material que enviei? O que achou?`,
          `Muitos ${profile.publico} me dizem que ${nd.dores[0] || "esse e o maior desafio"}. Voce tambem sente isso?`,
          `Tenho um metodo especifico pra resolver isso com ${profile.produto}. Quer que eu te explique em 2 minutos?`,
        ],
      },
      {
        cenario: "Lead quente",
        titulo: "Fechamento consultivo",
        mensagens: [
          `Baseado no que voce me contou, ${profile.produto} e exatamente o que voce precisa pra ${nd.desejos[0] || "resolver esse desafio"}.`,
          `O investimento e ${profile.ticketMedio} e voce tem garantia de 7 dias. Se nao gostar, devolvo 100%.`,
          `Posso te enviar o link agora? As vagas dessa condicao especial sao limitadas.`,
        ],
      },
    ],
    paginaVendas: {
      headline: `Pare de ${nd.dores[0] || "lutar sozinho"} e comece a ${nd.desejos[0] || "ter resultados reais"} com ${profile.produto}`,
      subheadline: `O metodo usado por ${profile.publico} para transformar ${profile.nicho}`,
      secoes: [
        { titulo: "O Problema", conteudo: `${profile.publico} enfrenta ${nd.dores.slice(0, 2).join(" e ")}. Isso custa tempo, dinheiro e energia todos os dias.` },
        { titulo: "A Solucao", conteudo: `${profile.produto} resolve isso com um metodo testado e comprovado. Sem complicacao, sem achismo.` },
        { titulo: "Os Resultados", conteudo: `${profile.publico} que usaram ${profile.produto} relatam ${nd.desejos.slice(0, 2).join(" e ")}.` },
        { titulo: "Garantia", conteudo: `7 dias de garantia incondicional. Se nao funcionar para voce, devolvemos cada centavo.` },
      ],
      ctaPrincipal: "QUERO COMECAR AGORA",
    },
    followUp: {
      estrategia: `Sequencia de 5 toques em 10 dias, alternando entre valor e oferta. Cada mensagem agrega algo novo — nunca repete a mesma abordagem.`,
      sequencia: [
        { dia: 1, canal: "WhatsApp", mensagem: `Oi! So passando pra ver se ficou alguma duvida sobre ${profile.produto}.`, objetivo: "Reabrir conversa" },
        { dia: 3, canal: "Email", mensagem: `Novo case: como [cliente] resolveu ${nd.dores[0] || "o problema"} em 30 dias.`, objetivo: "Prova social" },
        { dia: 5, canal: "DM", mensagem: `Separei um bonus especial pra quem fechar essa semana. Interesse?`, objetivo: "Urgencia e bonus" },
      ],
    },
    upsell: {
      estrategia: `Apos a compra de ${profile.produto}, oferecer complementos que aceleram o resultado. Timing ideal: 7-14 dias apos a compra, quando o cliente esta mais engajado.`,
      ofertas: [
        { produto: `Mentoria individual em ${profile.nicho}`, momento: "7 dias apos a compra", argumento: "Acelere seus resultados com acompanhamento personalizado" },
        { produto: `Comunidade VIP de ${profile.nicho}`, momento: "14 dias apos a compra", argumento: "Networking com outros profissionais e suporte continuo" },
      ],
    },
    _source: "local",
  };
}

export function generateTrafficCampaign(profile: UserProfile, plataforma: string) {
  const ctx = buildStrategicContext(profile);
  const nd = ctx.nichoData;

  const isMetaAds = plataforma.toLowerCase().includes("meta") || plataforma.toLowerCase().includes("facebook") || plataforma.toLowerCase().includes("instagram");
  const isTikTok = plataforma.toLowerCase().includes("tiktok");
  const isGoogle = plataforma.toLowerCase().includes("google");

  const ticketNum = parseFloat(profile.ticketMedio.replace(/[^\d,\.]/g, "").replace(",", ".")) || 100;
  const cpaAlvo = `R$ ${(ticketNum * 0.3).toFixed(0)}`;
  const diarioMinimo = `R$ ${Math.max(20, Math.round(ticketNum * 0.1)).toFixed(0)}`;
  const diarioIdeal = `R$ ${Math.max(50, Math.round(ticketNum * 0.3)).toFixed(0)}`;

  return {
    plataforma,
    estrategiaGeral: `Estrategia de trafego pago focada em ${profile.objetivo} para ${profile.nicho}. Fase 1: teste de criativos com orcamento controlado. Fase 2: escalar os vencedores verticalmente (+20% a cada 48h). Fase 3: diversificar publicos com lookalike dos melhores compradores. Regra de ouro: so escale o que ja provou.`,
    orcamento: {
      diarioMinimo,
      diarioIdeal,
      faseTesteLimite: `${Math.round(ticketNum * 2)} em 7 dias`,
      faseEscalaLimite: `${Math.round(ticketNum * 10)} por mes`,
    },
    campanhas: [
      {
        nome: `[TOFU] Descoberta - ${profile.nicho}`,
        objetivo: "Reconhecimento",
        faseFunil: "Topo",
        publicos: [
          { nome: `Interesse em ${profile.nicho}`, tipo: "Interesse", descricao: `Pessoas interessadas em ${profile.nicho} e temas relacionados`, tamanhoEstimado: "500k - 2M" },
          { nome: `Lookalike engajadores`, tipo: "Lookalike", descricao: `1-3% semelhante a quem engajou com seu conteudo organico`, tamanhoEstimado: "1M - 3M" },
        ],
        criativos: [
          {
            formato: isMetaAds ? "Video" : isTikTok ? "Video" : "Imagem",
            headline: `${nd.dores[0] || "Cansado de resultados mediocres"} em ${profile.nicho}?`,
            texto: `${profile.publico}: pare de ${nd.dores[0] || "perder tempo"}. Descubra o metodo que ja ajudou centenas de pessoas em ${profile.nicho}.`,
            cta: "Saiba Mais",
            gancho: `Hook em 1.5s: "${nd.dores[0] || "O maior erro"} que voce comete em ${profile.nicho}"`,
            dicas: `${isMetaAds ? "Video vertical 9:16, 15-30s, legenda grande" : isTikTok ? "Estilo nativo, sem producao excessiva, trend audio" : "Headlines claras, extensoes de sitelink"}`,
          },
          {
            formato: "Carrossel",
            headline: `5 erros fatais em ${profile.nicho}`,
            texto: `Se voce e ${profile.publico}, provavelmente comete pelo menos 3 desses erros. Descubra quais e como corrigir.`,
            cta: "Ver Agora",
            gancho: "Carrossel educativo com dados chocantes no primeiro slide",
            dicas: "Primeiro slide com numero impactante. Cada slide = 1 erro + solucao rapida.",
          },
        ],
        metricas: { cpcEstimado: `R$ ${(ticketNum * 0.01).toFixed(2)}`, ctrEsperado: "1.5% - 3%", cpaAlvo: "N/A (objetivo e alcance)" },
      },
      {
        nome: `[MOFU] Nutricao - ${profile.nicho}`,
        objetivo: "Engajamento",
        faseFunil: "Meio",
        publicos: [
          { nome: "Engajadores 30d", tipo: "Custom", descricao: "Quem interagiu com posts/perfil nos ultimos 30 dias", tamanhoEstimado: "10k - 100k" },
          { nome: "Visitantes site 60d", tipo: "Retargeting", descricao: "Quem visitou seu site ou landing page nos ultimos 60 dias", tamanhoEstimado: "5k - 50k" },
        ],
        criativos: [
          {
            formato: "Video",
            headline: `Como ${profile.publico} esta ${nd.desejos[0] || "transformando resultados"} com ${profile.produto}`,
            texto: `Depoimento real + metodo comprovado. Veja como funciona na pratica.`,
            cta: "Quero Saber Mais",
            gancho: "Depoimento real ou bastidores nos primeiros 2 segundos",
            dicas: "Use prova social real. Mostrar resultado tangivel. Depoimento > promessa.",
          },
        ],
        metricas: { cpcEstimado: `R$ ${(ticketNum * 0.02).toFixed(2)}`, ctrEsperado: "2% - 4%", cpaAlvo },
      },
      {
        nome: `[BOFU] Conversao - ${profile.produto}`,
        objetivo: "Conversoes",
        faseFunil: "Fundo",
        publicos: [
          { nome: "Engajadores quentes 14d", tipo: "Custom", descricao: "Quem interagiu multiplas vezes nos ultimos 14 dias", tamanhoEstimado: "2k - 20k" },
          { nome: "Carrinho abandonado", tipo: "Retargeting", descricao: "Quem clicou no link mas nao comprou", tamanhoEstimado: "500 - 5k" },
        ],
        criativos: [
          {
            formato: "Video",
            headline: `Ultima chance: ${profile.produto} com condicao especial`,
            texto: `Voce ja conhece ${profile.produto}. Ja viu os resultados. Agora e hora de agir. Condicao especial por tempo limitado.`,
            cta: "Comprar Agora",
            gancho: "Urgencia + escassez real nos primeiros 2 segundos",
            dicas: "Anuncio direto. Preco visivel. Garantia clara. CTA forte. Sem enrolacao.",
          },
        ],
        metricas: { cpcEstimado: `R$ ${(ticketNum * 0.03).toFixed(2)}`, ctrEsperado: "3% - 6%", cpaAlvo },
      },
    ],
    testesAB: [
      { elemento: "Criativo (hook)", variacaoA: "Hook com dor", variacaoB: "Hook com resultado", metricaDecisao: "CTR e hook rate", duracaoMinima: "5 dias" },
      { elemento: "Publico", variacaoA: "Interesse amplo", variacaoB: "Lookalike 1%", metricaDecisao: "CPA e ROAS", duracaoMinima: "7 dias" },
      { elemento: "Copy do anuncio", variacaoA: "Copy longa com storytelling", variacaoB: "Copy curta e direta", metricaDecisao: "Conversoes e CPA", duracaoMinima: "5 dias" },
    ],
    otimizacao: {
      regras: [
        "Espere 72h e 1000 impressoes antes de tomar decisao",
        "Pause criativos com CTR < 1% apos fase de aprendizado",
        `Escale vertical (+20% budget) criativos com CPA < ${cpaAlvo}`,
        "Rotacione criativos a cada 7-10 dias para evitar fadiga",
        "Nunca edite anuncios em fase de aprendizado — crie novos",
      ],
      sinaisEscalar: [
        `CPA consistente abaixo de ${cpaAlvo} por 3+ dias`,
        "ROAS acima de 3x por 48h consecutivas",
        "Frequencia abaixo de 2.0 com conversoes estaveis",
      ],
      sinaisPausar: [
        `CPA acima de 2x o target (${cpaAlvo}) por 48h`,
        "Frequencia acima de 4.0 (fadiga de publico)",
        "CTR caindo progressivamente por 3+ dias",
      ],
      frequenciaRevisao: "Diariamente nos primeiros 7 dias, depois a cada 3 dias",
    },
    funil: {
      estrategia: `Integrar trafego pago com conteudo organico. Organico aquece e educa, pago escala e converte. Retargeting e a ponte entre os dois.`,
      retargeting: [
        { publico: "Assistiu 75% do video TOFU", mensagem: "Conteudo educativo aprofundado + prova social", tempo: "1-7 dias" },
        { publico: "Clicou no link mas nao comprou", mensagem: "Depoimento + oferta com bonus exclusivo", tempo: "1-3 dias" },
        { publico: "Visitou pagina de vendas", mensagem: "Urgencia + garantia + FAQ das objecoes", tempo: "1-5 dias" },
      ],
    },
    errosEvitar: [
      "Escalar antes de validar — teste primeiro com orcamento pequeno",
      "Mudar publico e criativo ao mesmo tempo — teste uma variavel por vez",
      "Ignorar a frequencia — publico saturado gera feedback negativo",
      "Copiar criativos de outros nichos — adapte para a linguagem de " + profile.nicho,
      "Nao ter pixel/conversao configurado — sem dados, sem otimizacao",
    ],
    _source: "local",
  };
}
