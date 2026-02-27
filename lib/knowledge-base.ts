export interface NichoData {
  dores: string[];
  desejos: string[];
  objeções: string[];
  metricas: string[];
  vocabulario: string[];
  subnichos: string[];
  tiposConteudoTop: string[];
}

export interface FrameworkTemplate {
  nome: string;
  sigla: string;
  descricao: string;
  etapas: string[];
}

export const FRAMEWORKS_COPY: FrameworkTemplate[] = [
  {
    nome: "Problema - Agitação - Solução",
    sigla: "PAS",
    descricao: "Identifica o problema, intensifica a dor emocional, apresenta a solução",
    etapas: ["PROBLEMA: Apresente a dor de forma direta", "AGITACAO: Amplifique as consequências de não resolver", "SOLUCAO: Mostre o caminho claro"],
  },
  {
    nome: "Antes - Depois - Ponte",
    sigla: "ADP",
    descricao: "Mostra a situação atual, a situação desejada e o caminho entre elas",
    etapas: ["ANTES: Descreva a realidade atual do publico", "DEPOIS: Pinte o cenário ideal", "PONTE: Revele como chegar la"],
  },
  {
    nome: "Atenção - Interesse - Desejo - Acao",
    sigla: "AIDA",
    descricao: "Framework clássico de copywriting para guiar até a conversão",
    etapas: ["ATENCAO: Gancho impossível de ignorar", "INTERESSE: Informacao relevante que prende", "DESEJO: Beneficios que geram vontade", "ACAO: CTA claro e direto"],
  },
  {
    nome: "Gancho - História - Oferta",
    sigla: "GHO",
    descricao: "Estrutura de storytelling para vendas no Instagram",
    etapas: ["GANCHO: Frase de impacto nos primeiros 3 segundos", "HISTORIA: Narrativa que cria conexao e prova", "OFERTA: Apresentacao natural do produto/servico"],
  },
  {
    nome: "Estrela - História - Solução",
    sigla: "EHS",
    descricao: "Posiciona o publico como heroi da propria transformacao",
    etapas: ["ESTRELA: Apresente o protagonista (o publico)", "HISTORIA: Conte a jornada com conflito real", "SOLUCAO: Revele a virada e o método"],
  },
  {
    nome: "Funcionalidade - Vantagem - Beneficio",
    sigla: "FVB",
    descricao: "Transforma características do produto em benefícios emocionais",
    etapas: ["FUNCIONALIDADE: O que o produto faz", "VANTAGEM: Por que isso importa na pratica", "BENEFICIO: O sentimento e resultado final"],
  },
  {
    nome: "Os 4 Us",
    sigla: "4U",
    descricao: "Framework para títulos e ganchos de alto impacto",
    etapas: ["UTIL: Entrega valor real e aplicável", "URGENTE: Cria necessidade de agir agora", "UNICO: Diferente de tudo que já viram", "ULTRA-ESPECIFICO: Número, prazo ou metrica concreta"],
  },
  {
    nome: "Dor - Sonho - Fix",
    sigla: "DSF",
    descricao: "Conecta emoção negativa ao cenário ideal e oferece a ponte",
    etapas: ["DOR: Sentimento real que o publico vive hoje", "SONHO: O que eles realmente querem sentir/ter", "FIX: O método/produto que faz a transição"],
  },
  {
    nome: "Problema - Amplificacao - Historia - Transformacao - Oferta - Resposta",
    sigla: "PASTOR",
    descricao: "Framework de Ray Edwards que guia o leitor da dor até a conversão com empatia e storytelling",
    etapas: ["PROBLEMA: Identifique a dor principal do publico com precisão", "AMPLIFICACAO: Mostre as consequências de não resolver — custo emocional, financeiro e social", "HISTORIA: Conte uma história de transformação que gere identificação", "TRANSFORMACAO: Apresente o resultado alcançado — prova tangível", "OFERTA: Posicione seu produto/servico como a ponte natural", "RESPOSTA: CTA claro com instrução exata do próximo passo"],
  },
  {
    nome: "Antes - Depois - Ponte (Expandido)",
    sigla: "BAB+",
    descricao: "Versão expandida do Before-After-Bridge com contraste emocional profundo e prova social",
    etapas: ["ANTES: Descreva a situação atual com detalhes sensoriais e emocionais — o público precisa se reconhecer", "CONTRASTE: Acentue o gap entre onde estão e onde poderiam estar", "DEPOIS: Pinte o cenário transformado com vivacidade — use linguagem sensorial", "PROVA: Insira um elemento de credibilidade (depoimento, dado, caso real)", "PONTE: Revele o método/produto que conecta o antes ao depois"],
  },
  {
    nome: "Qualificar - Entender - Educar - Estimular - Transicionar",
    sigla: "QUEST",
    descricao: "Framework que filtra o público certo, educa e converte com elegância",
    etapas: ["QUALIFICAR: Faça uma pergunta ou afirmação que identifica o público ideal — quem é e quem não é", "ENTENDER: Demonstre empatia profunda pela situação deles — mostre que você sabe como se sentem", "EDUCAR: Compartilhe insight ou conhecimento valioso que muda a perspectiva", "ESTIMULAR: Crie desejo mostrando o que é possível com o método certo", "TRANSICIONAR: Faça a ponte natural para a oferta ou próximo passo"],
  },
  {
    nome: "Pare - Olhe - Aja - Compre",
    sigla: "SLAP",
    descricao: "Framework de ação rápida para conteúdos de alta conversão em feeds rápidos",
    etapas: ["PARE (Stop): Gancho visual ou textual que interrompe o scroll — pattern interrupt poderoso", "OLHE (Look): Conteúdo que prende a atenção e gera curiosidade imediata", "AJA (Act): Instrução clara de uma micro-ação — salvar, comentar, clicar", "COMPRE (Purchase): Transição para a oferta com benefício irresistível"],
  },
  {
    nome: "Promessa - Imagem - Prova - Empurrão",
    sigla: "PPPP",
    descricao: "Framework que constrói desejo progressivo até o fechamento",
    etapas: ["PROMESSA (Promise): Faça uma promessa específica e ousada sobre o resultado", "IMAGEM (Picture): Pinte uma imagem mental vívida de como será a vida após a transformação", "PROVA (Proof): Apresente evidência concreta — números, depoimentos, estudos, antes/depois", "EMPURRAO (Push): CTA com urgência ou escassez que elimina a procrastinação"],
  },
  {
    nome: "Estrela - Corrente - Gancho",
    sigla: "SCH",
    descricao: "Framework Star-Chain-Hook que captura, conecta e converte em sequência",
    etapas: ["ESTRELA (Star): Abra com algo que brilha — fato surpreendente, história cativante ou personagem magnético", "CORRENTE (Chain): Construa uma cadeia de argumentos, fatos e benefícios que sustentam a promessa inicial", "GANCHO (Hook): Feche com um gancho irresistível — CTA, oferta limitada ou pergunta que exige resposta"],
  },
  {
    nome: "Problema - Promessa - Prova - Proposta",
    sigla: "4P",
    descricao: "Framework direto de persuasão que cobre todas as bases da conversão",
    etapas: ["PROBLEMA: Nomeie o problema com clareza — o público precisa pensar 'isso sou eu'", "PROMESSA: Faça uma promessa específica de solução — com prazo, número ou resultado tangível", "PROVA: Sustente a promessa com evidência irrefutável — dados, casos, antes/depois", "PROPOSTA: Apresente sua oferta como a forma mais lógica de alcançar a promessa"],
  },
];

export const GATILHOS_MENTAIS: Record<string, string[]> = {
  escassez: [
    "Apenas {n} vagas disponíveis",
    "Essa oportunidade fecha em {prazo}",
    "Nunca mais vou abrir com esse preço",
    "Só para quem entrar esta semana",
    "Turma limitada a {n} pessoas",
  ],
  urgência: [
    "Último dia para garantir",
    "O preço aumenta amanhã",
    "Essa condição é só até {prazo}",
    "Quem entrar hoje ganha {bonus}",
    "Não vai ter replay nem gravação",
  ],
  prova_social: [
    "+{n} alunos já transformaram seu {nicho}",
    "Veja o que {publico} está dizendo nos depoimentos",
    "Esse método já gerou R$ {valor} em resultados para meus alunos",
    "Nota {nota}/5 com base em {n} avaliações reais",
    "Comunidade ativa com +{n} membros",
  ],
  autoridade: [
    "{anos} anos de experiência prática em {nicho}",
    "Já ajudei +{n} {publico} a alcançar resultados",
    "Formação em {area} + experiência real de mercado",
    "Reconhecido como referência em {nicho}",
    "Método validado por {n} casos reais",
  ],
  reciprocidade: [
    "Vou te entregar de graça o que outros cobram {valor}",
    "Esse conteúdo sozinho vale mais que muitos cursos pagos",
    "Salva esse post: é um mini-curso completo",
    "Te dei o mapa. Agora só falta você caminhar",
    "Pega esse presente e aplica hoje mesmo",
  ],
  antecipacao: [
    "Semana que vem vou revelar algo que vai mudar seu {nicho}",
    "Ative o sininho. O que vem aí vai te surpreender",
    "Estou preparando algo especial para {publico}",
    "Nos próximos dias você vai entender tudo",
    "Em breve: o maior lançamento que já fiz em {nicho}",
  ],
  novidade: [
    "Descoberta recente muda tudo sobre {nicho}",
    "Nova abordagem que {publico} ainda não conhece",
    "Técnica atualizada para o cenário atual de {nicho}",
    "O que mudou em {nicho} e ninguém está falando",
    "Método novo que substitui tudo que você sabia",
  ],
  pertencimento: [
    "Faça parte do grupo que está transformando {nicho}",
    "Junte-se a +{n} {publico} que já estão dentro",
    "Você não precisa fazer isso sozinho",
    "Nossa comunidade está esperando por você",
    "Entre para o time de {publico} que fazem acontecer",
  ],
  paradoxo_da_escolha: [
    "Pare de analisar 50 opções. Eu já testei todas e essa é a melhor",
    "Você não precisa de mais informação. Precisa de menos opções e mais ação",
    "Enquanto você compara alternativas, seus concorrentes já estão aplicando",
    "Simplifiquei tudo em {n} passos. Sem confusão, sem paralisia",
    "A melhor decisão é a que você toma agora, não a perfeita que nunca vem",
  ],
  efeito_dotacao: [
    "Imagine que isso já é seu. Agora imagine perder",
    "Teste grátis por {prazo} — depois você decide se quer devolver (spoiler: não vai querer)",
    "Quando você experimenta o resultado, não consegue mais voltar ao antes",
    "Essa estratégia já é sua. Agora só falta aplicar",
    "Você já investiu tempo lendo isso. O próximo passo é natural",
  ],
  efeito_ikea: [
    "Monte sua própria estratégia com esse framework",
    "Personalize esse método pro seu {nicho} — o resultado vai ser único",
    "Não é fórmula pronta. É um sistema que você adapta e faz seu",
    "Quando você constrói junto, o resultado tem 10x mais valor",
    "Essa ferramenta é sua — customize e veja a mágica acontecer",
  ],
  custo_afundado: [
    "Você já investiu {tempo} estudando {nicho}. Falta só o método certo pra colher",
    "Toda sua experiência até aqui te preparou pra esse momento",
    "Não desperdice o caminho que já percorreu. O próximo passo é esse",
    "Tudo que você aprendeu ganha sentido quando aplica esse framework",
    "Você já pagou o preço do aprendizado. Agora é hora de lucrar com ele",
  ],
  vies_status_quo: [
    "Fazer o mesmo e esperar resultado diferente: a definição de insanidade",
    "Seu concorrente mudou a estratégia há 6 meses. E você?",
    "Ficar parado também é uma escolha — e está te custando {valor} por mês",
    "A zona de conforto é o lugar mais caro que você pode morar",
    "O mercado mudou. Quem não se adapta, desaparece",
  ],
  efeito_enquadramento: [
    "Não é um gasto de R${valor}. É um investimento que retorna {n}x em {prazo}",
    "Você não está comprando um curso. Está comprando {n} horas da sua vida de volta",
    "Pense assim: quanto custa NÃO resolver isso por mais 1 ano?",
    "Divida por dia: menos que um café para transformar seu {nicho}",
    "Não é sobre o preço. É sobre o custo de continuar onde está",
  ],
  efeito_halo: [
    "Usado por {referência} e outros líderes de {nicho}",
    "O mesmo método que {referência} aplicou para alcançar {resultado}",
    "Reconhecido por especialistas como a melhor abordagem em {nicho}",
    "Se funciona para os top {n}% do mercado, funciona para você",
    "Validado por quem já está onde você quer chegar",
  ],
  efeito_manada: [
    "+{n} pessoas já começaram essa semana. Você vai ficar de fora?",
    "Todo mundo no seu nicho está migrando pra essa estratégia",
    "O movimento já começou. A questão é: você lidera ou segue?",
    "Veja por que {n} profissionais de {nicho} escolheram esse caminho",
    "A tendência é clara. Quem entende, já está dentro",
  ],
  facilidade_cognitiva: [
    "Tão simples que você aplica ainda hoje",
    "Se você sabe usar o Instagram, sabe usar esse método",
    "3 passos. 15 minutos. Resultado imediato",
    "Sem complicação, sem tecnicalidade. Direto ao ponto",
    "Até meu aluno mais iniciante aplicou no primeiro dia",
  ],
};

export const NEURO_HOOKS: Record<string, string[]> = {
  pattern_interrupt: [
    "Pare de scrollar. Isso pode mudar seu {nicho} hoje.",
    "O que vou te contar agora vai contra tudo que você já ouviu sobre {nicho}.",
    "Deleta tudo que você sabe sobre {nicho}. Começa de novo aqui.",
    "Se você está fazendo {ação comum}, pare agora. Está sabotando seus resultados.",
    "Isso vai te incomodar. Mas alguém precisa dizer.",
    "Aviso: esse conteúdo pode tornar tudo que você fazia obsoleto.",
    "Não leia isso se você não quer mudar de verdade.",
  ],
  open_loops: [
    "Vou te revelar o método que usei, mas primeiro preciso te contar uma coisa...",
    "Tem um erro que 97% dos profissionais de {nicho} cometem. O terceiro vai te chocar.",
    "Eu quase desisti de {nicho}. Até descobrir isso...",
    "O segredo não está onde você imagina. Fica até o final que eu explico.",
    "Existe um padrão escondido que separa quem tem resultado de quem não tem...",
    "Vou te mostrar nos próximos slides algo que nenhum guru de {nicho} vai te contar.",
    "Antes de te dar a resposta, preciso que você entenda uma coisa fundamental...",
  ],
  curiosity_gaps: [
    "O ingrediente secreto que fez {referência} dominar {nicho}",
    "Por que {ação contraintuitiva} funciona melhor que {ação óbvia}",
    "A pergunta que ninguém faz sobre {nicho} (e que muda tudo)",
    "O que {n}% dos top performers fazem diferente — e não é o que você pensa",
    "Descobri por acidente a estratégia que {resultado surpreendente}",
    "Existe uma técnica de {origem inesperada} que revoluciona {nicho}",
  ],
  identity_statements: [
    "Se você é do tipo que não aceita resultados mediocres, isso é pra você",
    "Isso é para quem já decidiu que vai dominar {nicho}",
    "Profissionais sérios de {nicho} já sabem disso. E você?",
    "Se você é {publico} e quer {resultado}, precisa entender isso",
    "Quem leva {nicho} a sério não ignora esse fundamento",
    "Isso separa amadores de profissionais em {nicho}",
  ],
  contrarian_hooks: [
    "Consistência não é a resposta. (E vou provar por quê)",
    "Pare de criar conteúdo de valor. Sério.",
    "O conselho mais popular sobre {nicho} está destruindo seus resultados",
    "Engajamento não paga suas contas. Isso sim:",
    "Todo mundo diz pra fazer {conselho popular}. Todo mundo está errado.",
    "A verdade inconveniente sobre {nicho} que ninguém quer admitir",
    "Quanto mais você segue as 'regras' de {nicho}, piores seus resultados",
  ],
  future_pacing: [
    "Imagina daqui {prazo}: você abrindo o celular e vendo {resultado desejado}",
    "Daqui 90 dias você vai olhar pra trás e agradecer ter tomado essa decisão hoje",
    "Visualiza sua vida quando {nicho} não for mais um problema, mas sua maior fonte de {resultado}",
    "O você de {prazo} vai te agradecer por ter lido isso até o final",
    "Fecha os olhos por 3 segundos. Imagina acordar amanhã com {resultado}. Isso é real pra quem aplica.",
    "Em {prazo} você vai estar exatamente onde está agora — ou completamente transformado. A escolha é hoje.",
  ],
};

export interface ObjecaoScript {
  objecao: string;
  tipo: string;
  neuro_principio: string;
  respostas: string[];
}

export const OBJECOES_UNIVERSAIS: ObjecaoScript[] = [
  {
    objecao: "Está muito caro",
    tipo: "preco",
    neuro_principio: "Reframing + Efeito Enquadramento: Mude a âncora mental do preço para o custo de não agir",
    respostas: [
      "Entendo. Me conta: quanto está te custando NÃO resolver isso por mês? Quando você coloca na ponta do lápis, o investimento se paga em {prazo}.",
      "Caro comparado a quê? Se isso te entrega {resultado}, o retorno é de {n}x. Na verdade, é o investimento mais barato que você pode fazer agora.",
      "Divida o valor por dia: dá menos que {comparação acessível}. Você pagaria {valor diário} por dia para ter {resultado}?",
      "Eu também pensava assim antes de investir no meu primeiro {produto similar}. Hoje vejo que o mais caro foi ter esperado.",
      "Preço é o que você paga. Valor é o que você recebe. Em {prazo}, esse investimento vira {resultado tangível}.",
    ],
  },
  {
    objecao: "Agora não é o momento certo",
    tipo: "timing",
    neuro_principio: "Viés do Status Quo + Custo de Oportunidade: Mostre que a inação tem preço e o momento perfeito não existe",
    respostas: [
      "Entendo. Mas deixa eu te perguntar: daqui a 6 meses, o que vai ter mudado se você não começar agora?",
      "O momento perfeito não existe. Existe o momento em que você decide parar de esperar. E quem espera, perde para quem age.",
      "Cada dia que passa sem resolver {problema} te custa {custo}. O melhor momento era ontem. O segundo melhor é agora.",
      "Sabe o que seus concorrentes que estão à frente fizeram de diferente? Começaram quando também não era o 'momento ideal'.",
      "Se não agora, quando? Essa pergunta já te trouxe até aqui. A resposta está na sua decisão de hoje.",
    ],
  },
  {
    objecao: "Não sei se confio / não conheço",
    tipo: "confianca",
    neuro_principio: "Prova Social + Autoridade + Reciprocidade: Construa confiança com evidência e vulnerabilidade genuína",
    respostas: [
      "Faz total sentido. Por isso te convido a ver os depoimentos de +{n} {publico} que estavam exatamente onde você está. Os resultados falam por si.",
      "Não precisa confiar em mim. Confie nos {n} casos documentados de {publico} que alcançaram {resultado} com esse método.",
      "Vou te dar acesso a {conteúdo gratuito} para você experimentar o método antes de investir. Quando você ver o resultado, a confiança vem naturalmente.",
      "Eu construí minha reputação em {anos} anos entregando resultado real. Aqui está meu histórico: {prova concreta}.",
      "Entendo a cautela — é inteligente. Olha, tenho garantia de {prazo} dias. Se não fizer sentido, você recebe 100% de volta. O risco é zero.",
    ],
  },
  {
    objecao: "Não sei se preciso disso",
    tipo: "necessidade",
    neuro_principio: "Níveis de Consciência (Schwartz) + Amplificação de Dor: Eleve a consciência do problema e suas consequências",
    respostas: [
      "Posso te fazer uma pergunta? {pergunta diagnóstica que revela a dor}. Se respondeu sim, então precisa mais do que imagina.",
      "A maioria das pessoas não sabe que precisa até ver o resultado de quem aplicou. Quando {publico} viu {resultado}, percebeu que estava deixando {valor} na mesa.",
      "Você não precisa se está satisfeito com seus resultados atuais em {nicho}. Mas se sente que poderia estar {resultado desejado}, então isso foi feito pra você.",
      "Sabe qual é o maior custo invisível? Não saber o que você está perdendo. Me conta: como está seu {métrica relevante} hoje?",
      "Talvez você não precise. Mas me diz: o que acontece se nos próximos 12 meses nada mudar no seu {nicho}?",
    ],
  },
  {
    objecao: "Preciso consultar alguém / pensar melhor",
    tipo: "autoridade",
    neuro_principio: "Escassez + Custo Afundado + Autonomia: Respeite a decisão mas crie urgência com evidência",
    respostas: [
      "Claro, decisões importantes merecem reflexão. Só quero te alertar que {elemento de escassez} e não quero que você perca essa oportunidade.",
      "Faz sentido. Enquanto você decide, posso te enviar {material de apoio} para te ajudar na decisão? Muitas vezes a dúvida se resolve com mais informação.",
      "Entendo perfeitamente. Me conta: o que especificamente te faria dizer sim com confiança? Talvez eu possa te ajudar com isso agora.",
      "Sem problema. Só compartilho que {n}% das pessoas que 'pensaram melhor' voltaram depois — mas aí {bônus/preço} já não estava mais disponível.",
      "Respeito totalmente. Uma sugestão: anota as perguntas que surgirem e me manda. Prefiro que você entre 100% seguro do que com dúvidas.",
    ],
  },
];

export const PRINCIPIOS_CIALDINI: Record<string, string> = {
  reciprocidade: "Entregue valor genuíno primeiro. Quando você dá algo útil de graça, o público sente a necessidade natural de retribuir — seja engajando, compartilhando ou comprando.",
  compromisso: "Comece com micro-compromissos. Peça para salvar, comentar, responder enquetes. Quem se compromete com pequenas ações tende a dizer sim para ações maiores.",
  prova_social: "Mostre que outros já estão fazendo. Depoimentos, números, prints de resultados. O cérebro humano confia no que a maioria valida.",
  autoridade: "Demonstre expertise de forma natural. Não diga que é especialista — prove com conteúdo que só um especialista saberia criar.",
  afinidade: "Pessoas compram de quem gostam. Mostre sua personalidade, seja vulnerável, conte histórias reais. Conexão emocional vende mais que argumentos lógicos.",
  escassez: "O medo de perder é mais forte que o desejo de ganhar. Vagas limitadas, prazos reais e bônus exclusivos ativam a ação imediata.",
};

export const ALGORITMO_INSTAGRAM = {
  sinais_ranking: [
    "Tempo de visualização: quanto mais tempo o usuario fica no seu conteúdo, melhor o ranking",
    "Salvamentos: o sinal mais forte de valor. Conteúdo que e salvo e distribuido para mais pessoas",
    "Compartilhamentos: quando alguém envia para outro, o Instagram entende que o conteúdo e relevante",
    "Comentarios significativos: comentários com mais de 4 palavras pesam mais que emojis soltos",
    "Retorno ao perfil: se a pessoa volta ao seu perfil após ver o conteúdo, o vinculo se fortalece",
    "Visualizacao completa: Reels assistidos até o final tem muito mais distribuição",
  ],
  melhores_praticas: [
    "Poste consistentemente nos mesmos horários para treinar o algoritmo sobre sua audiência",
    "Responda comentários nos primeiros 30 minutos — isso sinaliza engajamento ativo",
    "Use hashtags de nicho (10-50K posts) ao inves de hashtags gigantes (+1M posts)",
    "Crie conteúdo que gera salvamento: tutoriais, listas, checklists, frameworks",
    "Compartilhe nos Stories imediatamente após publicar para dar impulso inicial",
    "Use todos os formatos: o Instagram favorece perfis que usam Reels, Carrosseis, Stories e Lives",
    "Frequencia ideal: 3-5 Reels/semana + 2-3 Carrosseis + Stories diarios",
    "Legendas longas (+500 caracteres) aumentam o tempo de permanência no post",
    "Encoraje DMs: o Instagram prioriza conteúdo de contas com conversas ativas",
  ],
  formatos_performance: {
    Reel: "Maior alcance orgânico. Ideal para atrair novos seguidores. Videos de 30-90s performam melhor. Gancho nos primeiros 1.5s e crucial.",
    Carrossel: "Maior taxa de salvamento e compartilhamento. Ideal para conteúdo educativo. 7-10 slides e o ponto ideal. Segundo slide determina se a pessoa continua.",
    Story: "Maior taxa de resposta e conexao. Ideal para nutrir a audiência existente. 3-7 stories/dia. Stickers interativos aumentam 30% o engajamento.",
    Legenda: "Maior tempo de leitura. Ideal para storytelling e conexao profunda. 800-2000 caracteres geram mais salvamentos. Quebra em paragrafos curtos.",
  },
};

export const NICHOS_DATABASE: Record<string, NichoData> = {
  "Marketing Digital": {
    dores: [
      "Posta todo dia e não vende nada",
      "Não sabe o que publicar amanha",
      "Algoritmo parece que esconde o conteúdo",
      "Seguidores não viram clientes",
      "Gasta horas criando conteúdo sem retorno financeiro",
    ],
    desejos: [
      "Ter um perfil que vende no orgânico todos os dias",
      "Ser reconhecido como autoridade no nicho",
      "Ter liberdade de tempo e geográfica",
      "Criar uma comunidade de fãs engajados",
    ],
    objeções: [
      "Não tenho tempo pra criar conteúdo",
      "Já comprei cursos demais e não apliquei",
      "Tenho vergonha de aparecer",
    ],
    metricas: ["alcance", "engajamento", "taxa de conversão", "CPL", "ROI"],
    vocabulario: ["leads", "funil", "copy", "tráfego", "conversão", "engajamento", "alcance", "CTA"],
    subnichos: ["Gestão de Tráfego", "Copywriting", "Social Media", "Infoprodutos", "Afiliados"],
    tiposConteudoTop: ["Reel educativo", "Carrossel de ferramentas", "Story de bastidores", "Live de perguntas"],
  }
};
