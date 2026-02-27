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
      "Não tem estratégia clara de conteúdo",
      "Fica perdido entre tantas tendências e modismos",
      "Compara seus resultados com perfis maiores e desanima",
      "Investe em trafego pago e não converte",
      "Não sabe como monetizar a audiência que tem",
      "Tem medo de aparecer e se expor nas redes",
      "Não consegue manter consistência nas publicações",
    ],
    desejos: [
      "Ter um perfil que vende no orgânico todos os dias",
      "Saber exatamente o que postar e quando",
      "Ser reconhecido como autoridade no nicho",
      "Transformar seguidores em clientes fieis",
      "Criar conteúdo com rapidez e qualidade",
      "Ter um funil orgânico que funciona no automático",
      "Viver exclusivamente do digital com liberdade",
      "Dominar o algoritmo ao inves de ser refem dele",
    ],
    objeções: [
      "Já tentei e não funcionou pra mim",
      "Não tenho tempo pra produzir conteúdo",
      "Meu nicho e muito concorrido",
      "Não tenho dinheiro pra investir em ferramentas",
      "Não sei mexer em tecnologia",
      "Tenho poucos seguidores, ninguém vai ver",
      "Preciso de resultados rápidos",
      "Já comprei cursos demais e não apliquei",
    ],
    metricas: ["alcance", "engajamento", "taxa de conversão", "CPL", "ROI", "taxa de abertura", "CTR", "CPA"],
    vocabulario: ["funil", "lead", "copy", "CTA", "headline", "landing page", "trafego orgânico", "persona", "ICP", "PLR", "infoproduto", "VSL", "webinario"],
    subnichos: ["Trafego pago", "Copywriting", "Social media", "SEO", "E-mail marketing", "Infoprodutos", "Afiliados", "Lancamentos"],
    tiposConteudoTop: ["Tutorial rápido", "Antes e depois de estratégia", "Mito vs Realidade", "Checklist pronta", "Comparativo de ferramentas"],
  },
  "Fitness / Academia": {
    dores: [
      "Treina todo dia e não ve resultado no espelho",
      "Não consegue manter a dieta por mais de 1 semana",
      "Falta de motivação pra ir na academia",
      "Não sabe montar um treino eficiente",
      "Se lesiona porque treina errado",
      "Quer emagrecer mas não sabe por onde comecar",
      "Come bem durante o dia e destrui tudo a noite",
      "Não tem tempo pra treinar com a rotina corrida",
      "Toma suplemento sem saber se funciona",
      "Faz cardio demais e perde massa muscular",
      "Plateau de resultados: estagnado ha meses",
      "Vergonha de ir na academia sendo iniciante",
    ],
    desejos: [
      "Ter o corpo que sempre sonhou sem sofrer",
      "Energia e disposicao o dia inteiro",
      "Rotina de treino que cabe na agenda",
      "Saber exatamente o que comer em cada refeicao",
      "Resultado visível em 90 dias",
      "Construir um estilo de vida saudável sustentável",
      "Ganhar massa muscular de forma natural",
      "Autoestima elevada ao se olhar no espelho",
    ],
    objeções: [
      "Não tenho tempo pra treinar",
      "Academia e muito cara",
      "Dieta e muito restritiva",
      "Já tentei e não consigo manter",
      "Tenho problema de saude que me limita",
      "Preciso de resultado rápido",
      "Suplementos sao caros demais",
      "Não gosto de treinar sozinho",
    ],
    metricas: ["% gordura corporal", "massa magra", "carga de treino", "medidas corporais", "peso na balanca", "VO2 max"],
    vocabulario: ["hipertrofia", "cutting", "bulking", "macro", "deficit calórico", "superavit", "periodização", "drop set", "progressive overload", "HIIT"],
    subnichos: ["Musculacao", "CrossFit", "Yoga", "Calistenia", "Corrida", "Pilates", "Funcional", "Bodybuilding natural"],
    tiposConteudoTop: ["Execução correta do exercício", "Receita fit rápida", "Treino de X minutos", "Mito do fitness", "Transformacao real"],
  },
  "Saude Mental / Bem-estar": {
    dores: [
      "Ansiedade que paralisa no dia a dia",
      "Burnout: exaustao total sem conseguir parar",
      "Insonia e dificuldade para descansar de verdade",
      "Autocobrança constante e perfeccionismo tóxico",
      "Sensacao de vazio mesmo tendo tudo",
      "Dificuldade em dizer não e estabelecer limites",
      "Comparacao constante nas redes sociais",
      "Crises de pânico que surgem do nada",
      "Solidao mesmo estando rodeado de pessoas",
      "Procrastinacao cronica por medo de falhar",
    ],
    desejos: [
      "Paz interior e equilibrio emocional",
      "Dormir bem e acordar disposto",
      "Ter relacionamentos saudaveis",
      "Autoconhecimento profundo",
      "Viver no presente sem ansiedade do futuro",
      "Autoestima genuína e duradoura",
      "Saber lidar com emocoes dificeis",
      "Rotina que nutre mente e corpo",
    ],
    objeções: [
      "Terapia e muito cara",
      "Não acredito em autoajuda",
      "Meu problema e mais sério que isso",
      "Não tenho tempo pra cuidar de mim",
      "Tenho vergonha de pedir ajuda",
      "Já tentei de tudo e nada funciona",
    ],
    metricas: ["nível de estresse", "qualidade do sono", "frequência de crises", "escala de bem-estar", "dias de pratica"],
    vocabulario: ["mindfulness", "autorregulacao", "inteligência emocional", "resiliencia", "autocompaixao", "neuroplasticidade", "meditação", "journaling"],
    subnichos: ["Ansiedade", "Meditacao", "Produtividade consciente", "Relacionamentos", "Autoestima", "Terapia online"],
    tiposConteudoTop: ["Tecnica pratica de respiracao", "Reflexao do dia", "Sinal de que você precisa de ajuda", "Habito de 5 minutos", "Desmistificando saude mental"],
  },
  "Empreendedorismo": {
    dores: [
      "Trabalha 14 horas por dia e não ve o dinheiro entrar",
      "Medo de largar o emprego pra empreender",
      "Não sabe precificar e cobra barato demais",
      "Solidao do empreendedor: ninguém entende sua jornada",
      "Faz tudo sozinho e não consegue escalar",
      "Fluxo de caixa imprevisível: meses bons e meses terriveis",
      "Funcionarios que não vestem a camisa",
      "Impostos e burocracia que sufocam",
      "Não sabe vender sem parecer desesperado",
      "Concorrentes vendem mais barato e roubam clientes",
      "Dificuldade em delegar: ninguém faz tao bem quanto eu",
      "Sindrome do impostor: sera que sou bom o suficiente?",
    ],
    desejos: [
      "Faturamento previsível e crescente",
      "Liberdade financeira e de tempo",
      "Equipe engajada que faz o negócio rodar sem voce",
      "Ser referência no mercado",
      "Escalar sem perder qualidade",
      "Sistema de vendas que funciona no automático",
      "Margem de lucro saudável",
      "Impactar vidas com o que faz",
    ],
    objeções: [
      "Não tenho capital para investir",
      "O mercado está saturado",
      "Não tenho experiência em gestão",
      "Tenho medo de fracassar publicamente",
      "Não sei por onde comecar",
      "Já quebrei um negócio antes",
    ],
    metricas: ["faturamento mensal", "margem de lucro", "CAC", "LTV", "churn rate", "ticket medio", "MRR", "break-even"],
    vocabulario: ["MVP", "bootstrapping", "product-market fit", "escalabilidade", "valuation", "pitch", "cap table", "runway", "cashflow", "networking"],
    subnichos: ["Startup", "E-commerce", "Servicos", "SaaS", "Franquias", "Negocio local", "Consultoria", "Freelancer"],
    tiposConteudoTop: ["História de superacao", "Número real do meu negocio", "Erro que me custou R$", "Passo a passo de como fiz", "Licao de empreendedor"],
  },
  "Coaching / Desenvolvimento Pessoal": {
    dores: [
      "Sabe o que precisa fazer mas não consegue agir",
      "Procrastinacao cronica que sabota os resultados",
      "Falta de clareza sobre propósito e direcao de vida",
      "Autossabotagem inconsciente nos momentos decisivos",
      "Dificuldade em estabelecer e manter hábitos",
      "Sindrome do impostor que trava o crescimento",
      "Medo de julgamento que impede de comecar",
      "Vive no piloto automático sem intencionalidade",
      "Não consegue definir metas claras e alcancaveis",
      "Relacionamentos tóxicos que drenam energia",
    ],
    desejos: [
      "Clareza total sobre quem e e o que quer",
      "Disciplina inabalavel",
      "Confianca para tomar decisoes importantes",
      "Alta performance sem sacrificar saude mental",
      "Proposito alinhado com acoes diarias",
      "Mentalidade de crescimento constante",
      "Vida intencional e significativa",
    ],
    objeções: [
      "Coaching e coisa de gente fraca",
      "Posso aprender sozinho com livros",
      "E muito caro e não garante resultado",
      "Já li todos os livros de autoajuda",
      "Meu problema não e falta de conhecimento",
    ],
    metricas: ["nível de satisfação de vida", "metas alcancadas", "hábitos consistentes", "energia diaria", "clareza de propósito"],
    vocabulario: ["mindset", "zona de conforto", "inteligência emocional", "accountability", "ikigai", "flow state", "meta SMART", "keystone habit"],
    subnichos: ["Produtividade", "Lideranca", "Inteligencia emocional", "Habitos", "Proposito", "Comunicacao"],
    tiposConteudoTop: ["Exercicio prático de autoconhecimento", "Habito que mudou minha vida", "Pergunta poderosa do dia", "Framework de decisão", "Mito do desenvolvimento pessoal"],
  },
  "Moda / Estilo": {
    dores: [
      "Armario cheio e nada pra vestir",
      "Não sabe combinar pecas e fica inseguro",
      "Gasta dinheiro com roupas que nunca usa",
      "Não se sente bem com o proprio corpo ao se vestir",
      "Não sabe qual e seu estilo pessoal",
      "Segue tendências que não combinam consigo",
      "Não sabe se vestir para ocasioes específicas",
      "Acha que moda e superficial e sem importancia",
    ],
    desejos: [
      "Se vestir com confiança todos os dias",
      "Ter um guarda-roupa funcional e inteligente",
      "Desenvolver um estilo pessoal autentico",
      "Saber comprar pecas que realmente usa",
      "Transmitir profissionalismo e personalidade pela roupa",
      "Moda sustentável e consciente",
    ],
    objeções: ["Moda e muito cara", "Não tenho corpo pra isso", "Não entendo de moda", "Não tenho tempo pra pensar em roupa"],
    metricas: ["custo por uso", "pecas no guarda-roupa", "combinacoes possiveis", "satisfação com visual"],
    vocabulario: ["capsule wardrobe", "color analysis", "body shape", "mix and match", "statement piece", "basics", "layering", "proporção"],
    subnichos: ["Moda feminina", "Moda masculina", "Consultoria de imagem", "Moda sustentável", "Moda plus size", "Street style"],
    tiposConteudoTop: ["Look do dia", "5 formas de usar 1 peca", "Erros de estilo mais comuns", "Como se vestir para X", "Tendencia vs Estilo clássico"],
  },
  "Culinaria / Receitas": {
    dores: [
      "Não sabe cozinhar e vive de delivery",
      "Falta de tempo para cozinhar no dia a dia",
      "Receitas que nunca dao certo",
      "Não sabe o que fazer com os ingredientes que tem",
      "Cozinha sempre as mesmas coisas",
      "Queria cozinhar saudável mas acha sem graca",
      "Desperdicio de comida por falta de planejamento",
      "Medo de cozinhar para outras pessoas",
    ],
    desejos: [
      "Receitas praticas que ficam prontas em 30 minutos",
      "Impressionar familia e amigos com pratos incriveis",
      "Economizar com comida caseira gostosa",
      "Alimentacao saudável sem abrir mao do sabor",
      "Cozinhar com confiança e criatividade",
      "Transformar cozinha em fonte de renda",
    ],
    objeções: ["Não sei nem fritar um ovo", "Ingredientes gourmet sao caros", "Não tenho equipamentos", "Não tenho paciência"],
    metricas: ["tempo de preparo", "custo por porção", "calorias", "avaliação do prato", "receitas dominadas"],
    vocabulario: ["mise en place", "sous vide", "refogar", "selar", "emulsao", "batch cooking", "meal prep", "umami", "comfort food"],
    subnichos: ["Confeitaria", "Comida fit", "Vegano", "Churrasco", "Cozinha internacional", "Low carb", "Marmita"],
    tiposConteudoTop: ["Receita em 60 segundos", "Com 3 ingredientes", "Erros que todo mundo comete", "Truque de chef", "Receita que viralizou"],
  },
  "Finanças Pessoais": {
    dores: [
      "Dinheiro acaba antes do mes terminar",
      "Dividas que parecem não ter fim",
      "Não consegue guardar dinheiro",
      "Não entende nada de investimento",
      "Gastos invisíveis que drenam o salario",
      "Briga por dinheiro no casamento",
      "Salario alto mas patrimonio zero",
      "Medo de ficar pobre na velhice",
      "Compra por impulso e se arrepende depois",
      "Não tem reserva de emergência",
    ],
    desejos: [
      "Liberdade financeira e independência",
      "Dinheiro trabalhando para voce",
      "Reserva de emergência de 12 meses",
      "Aposentadoria antecipada (FIRE)",
      "Renda passiva que cobre despesas",
      "Organizacao financeira sem planilhas complicadas",
      "Investir com segurança e retorno",
      "Gastar sem culpa em coisas que importam",
    ],
    objeções: ["Ganho muito pouco pra investir", "Não tenho paciência pra planilha", "Investimento e pra rico", "Tenho medo de perder dinheiro"],
    metricas: ["patrimonio liquido", "taxa de poupanca", "rentabilidade", "divida vs renda", "reserva de emergência (meses)", "renda passiva mensal"],
    vocabulario: ["CDI", "Selic", "renda fixa", "renda variavel", "FII", "ETF", "aportes", "juros compostos", "inflacao", "diversificacao"],
    subnichos: ["Investimentos", "Organizacao financeira", "Renda extra", "Criptomoedas", "Educacao financeira para casais", "FIRE"],
    tiposConteudoTop: ["Quanto rende R$X no Tesouro", "Erro financeiro que te custa caro", "Desafio das 52 semanas", "Comparativo de investimentos", "Habito de rico vs hábito de pobre"],
  },
  "Beleza / Skincare": {
    dores: [
      "Acne que não melhora com nada",
      "Pele oleosa que brilha o dia inteiro",
      "Manchas que não saem",
      "Não sabe quais produtos usar pra sua pele",
      "Gasta fortunas em skincare que não funciona",
      "Envelhecimento preçoce e linhas de expressao",
      "Pele sensivel que reage a tudo",
      "Rotina de skincare confusa demais",
    ],
    desejos: [
      "Pele bonita sem base",
      "Rotina simples que funciona",
      "Produtos certos pro seu tipo de pele",
      "Prevencao do envelhecimento",
      "Autoestima elevada sem maquiagem",
      "Brilho natural e saudável",
    ],
    objeções: ["Skincare e muito caro", "Não tenho tempo pra rotina", "Minha pele e muito sensivel", "Não sei por onde comecar"],
    metricas: ["nível de hidratacao", "oleosidade", "número de acnes", "textura da pele", "uniformidade de tom"],
    vocabulario: ["acido hialuronico", "retinol", "niacinamida", "protetor solar", "double cleansing", "barreira cutanea", "glass skin", "slugging"],
    subnichos: ["Skincare coreano", "Pele oleosa", "Anti-aging", "Acne adulta", "Skincare masculino", "Clean beauty"],
    tiposConteudoTop: ["Rotina de 3 passos", "Produto bom e barato", "Ingrediente que você precisa conhecer", "Antes e depois", "Erro de skincare que piora sua pele"],
  },
  "Tecnologia": {
    dores: [
      "Não entende as novas tecnologias e se sente para tras",
      "Medo de ser substituido pela IA no trabalho",
      "Dificuldade em escolher o melhor equipamento",
      "Paga caro em servicos tech desnecessários",
      "Privacidade e segurança digital",
      "Não sabe usar as ferramentas certas pra ser produtivo",
      "Acompanhar a velocidade das mudanças tecnologicas",
    ],
    desejos: [
      "Dominar ferramentas de IA para produtividade",
      "Ser mais eficiente com tecnologia",
      "Escolher os melhores gadgets sem gastar demais",
      "Seguranca digital sem paranoia",
      "Entender tendências pra se preparar pro futuro",
    ],
    objeções: ["Tecnologia e muito complicada", "Muda muito rápido", "Não sou de exatas", "E caro demais"],
    metricas: ["tempo economizado", "produtividade", "custo-benefício", "segurança", "adocao de ferramentas"],
    vocabulario: ["IA", "machine learning", "cloud", "SaaS", "blockchain", "IoT", "API", "prompt engineering", "automacao"],
    subnichos: ["IA e ChatGPT", "Programacao", "Gadgets e reviews", "Cybersegurança", "No-code", "Automacao"],
    tiposConteudoTop: ["Ferramenta que você precisa conhecer", "IA vs Humano", "Setup tour", "Prompt que você precisa", "Comparativo de gadgets"],
  },
  "Educacao": {
    dores: [
      "Alunos desmotivados que não prestam atenção",
      "Excesso de burocracia e pouco tempo pra ensinar",
      "Salario baixo apesar do trabalho exaustivo",
      "Dificuldade em adaptar o ensino pra era digital",
      "Pais que não participam da educacao dos filhos",
      "Alunos com dificuldades de aprendizagem não atendidos",
      "Burnout docente e exaustao emocional",
    ],
    desejos: [
      "Impactar a vida de alunos de verdade",
      "Métodologias que engajam e funcionam",
      "Reconhecimento profissional e financeiro",
      "Equilibrio entre trabalho e vida pessoal",
      "Dominar ferramentas digitais de ensino",
      "Transformar conhecimento em renda extra online",
    ],
    objeções: ["Não tenho tempo", "Educacao não da dinheiro", "Já estou velho pra aprender coisas novas", "O sistema não deixa inovar"],
    metricas: ["engajamento de alunos", "taxa de aprovacao", "satisfação", "horas de estudo", "resultados em avaliações"],
    vocabulario: ["métodologia ativa", "gamificacao", "BNCC", "competencias socioemocionais", "EaD", "sala invertida", "STEM"],
    subnichos: ["Ensino fundamental", "Ensino medio", "Vestibular", "Concursos", "EaD", "Educacao infantil", "Educacao inclusiva"],
    tiposConteudoTop: ["Técnica de estudo em X minutos", "Ferramenta gratuita para professores", "Dinâmica que engaja a turma", "Como explicar X de forma simples", "Hack de produtividade acadêmica"],
  },
  "Maternidade / Paternidade": {
    dores: [
      "Culpa de mae/pai que trabalha fora",
      "Exaustao constante e falta de sono",
      "Não saber lidar com birras e limites",
      "Pressao social sobre criação dos filhos",
      "Perda de identidade após virar mae/pai",
      "Solidao da maternidade/paternidade",
      "Dificuldade na amamentacao",
      "Ansiedade com o desenvolvimento do bebe",
    ],
    desejos: [
      "Criar filhos seguros e independentes",
      "Ter mais paciência e presença",
      "Conciliar trabalho e maternidade/paternidade",
      "Rotina organizada com criancas",
      "Relacao saudável com os filhos",
      "Tempo de qualidade com a familia",
    ],
    objeções: ["Cada crianca e diferente", "Minha mae criou diferente e eu estou bem", "Não tenho tempo pra ler sobre educacao infantil"],
    metricas: ["qualidade do sono", "rotina estruturada", "momentos de conexao", "nível de estresse", "desenvolvimento infantil"],
    vocabulario: ["disciplina positiva", "apego seguro", "BLW", "introducao alimentar", "sono seguro", "marcos do desenvolvimento", "exterogestacao"],
    subnichos: ["Gestacao", "Parto humanizado", "Amamentacao", "Primeira infancia", "Educacao parental", "Paternidade ativa"],
    tiposConteudoTop: ["Rotina de sono do bebe", "O que fazer quando a crianca faz birra", "Brincadeira por faixa etaria", "Minha experiência real como mae/pai", "Dica de pediatra"],
  },
  "Viagem / Travel": {
    dores: [
      "Quer viajar mas acha que e caro demais",
      "Não sabe planejar um roteiro eficiente",
      "Medo de viajar sozinho",
      "Sempre cai em armadilha de turista",
      "Não sabe encontrar passagens baratas",
      "Dificuldade com idiomas em outros paises",
      "Ansiedade de viagem e medo de aviao",
    ],
    desejos: [
      "Conhecer o mundo gastando pouco",
      "Viver experiências autenticas e locais",
      "Trabalhar viajando (nomade digital)",
      "Roteiros perfeitos sem estresse",
      "Milhas e viagens de graca",
      "Fotografias incriveis dos destinos",
    ],
    objeções: ["Não tenho dinheiro", "Não tenho tempo", "Tenho medo de viajar sozinho", "Não falo outros idiomas"],
    metricas: ["custo por dia", "paises visitados", "milhas acumuladas", "economia vs viagem convencional"],
    vocabulario: ["milhas", "stopover", "mochilao", "hostel", "roteiro", "low cost", "visa", "travel hacking", "nomade digital"],
    subnichos: ["Mochilao", "Viagem em familia", "Luxo acessível", "Nomade digital", "Road trip", "Ecoturismo"],
    tiposConteudoTop: ["Roteiro de X dias em Y", "Quanto gastei em X", "Dica que ninguém conta", "Lugar escondido em X", "Erros de viajante iniciante"],
  },
  "Pets / Animais": {
    dores: [
      "Pet destroi a casa quando fica sozinho",
      "Não sabe educar sem agressividade",
      "Gastos altissimos com veterinario",
      "Pet com ansiedade de separacao",
      "Não sabe escolher a racao certa",
      "Dificuldade em passear com o cachorro",
      "Pet doente e não sabe o que fazer",
    ],
    desejos: [
      "Pet obediente e feliz",
      "Saude do pet em dia gastando menos",
      "Convivencia harmoniosa em casa",
      "Entender a linguagem do pet",
      "Alimentacao natural e saudável",
      "Pet socializado e tranquilo",
    ],
    objeções: ["Meu pet já e velho pra aprender", "Não tenho tempo pra treinar", "Adestramento e caro"],
    metricas: ["comportamento do pet", "gastos veterinarios", "qualidade de vida", "obediencia"],
    vocabulario: ["reforco positivo", "socializacao", "enriquecimento ambiental", "AN (alimentação natural)", "BARF", "cinofilia", "etologia"],
    subnichos: ["Adestramento", "Nutricao pet", "Gatos", "Pet exotico", "Resgate animal", "Veterinaria preventiva"],
    tiposConteudoTop: ["Truque em 3 passos", "Alimento que seu pet não pode comer", "DIY brinquedo para pet", "Sinal de que seu pet está doente", "Antes e depois de adestramento"],
  },
  "Relacionamentos": {
    dores: [
      "Sempre se apaixona pela pessoa errada",
      "Não consegue manter um relacionamento longo",
      "Comunicacao ruim que gera brigas constantes",
      "Dependencia emocional sufocante",
      "Medo de ficar sozinho pra sempre",
      "Traicao e dificuldade em confiar",
      "Não sabe colocar limites saudaveis",
      "Rotina que esfriou o relacionamento",
    ],
    desejos: [
      "Relacionamento saudável e leve",
      "Comunicacao clara e sem drama",
      "Atrair a pessoa certa",
      "Reconquistar a paixao do inicio",
      "Independencia emocional",
      "Conexao profunda e verdadeira",
    ],
    objeções: ["Todo relacionamento e assim mesmo", "Não acredito mais em amor", "E questão de sorte", "Já estou velho pra isso"],
    metricas: ["satisfação no relacionamento", "frequência de conflitos", "qualidade da comunicação", "intimidade"],
    vocabulario: ["linguagem do amor", "apego seguro/ansioso/evitativo", "comunicação nao-violenta", "codependencia", "boundaries"],
    subnichos: ["Namoro", "Casamento", "Divorcio", "Sedução", "Autoamor", "Relacionamentos tóxicos"],
    tiposConteudoTop: ["Red flag que você ignora", "Frase que muda a comunicação", "Teste: qual seu estilo de apego", "Como resolver briga em 5 minutos", "Verdade sobre relacionamentos"],
  },
  "Decoracao / Casa": {
    dores: [
      "Casa sem identidade visual ou harmonia",
      "Quer renovar mas não tem dinheiro pra reforma",
      "Não sabe combinar cores e estilos",
      "Espacos pequenos que parecem apertados",
      "Moveis que não funcionam pra rotina",
      "Cozinha desorganizada e pouco funcional",
    ],
    desejos: [
      "Casa bonita com orcamento limitado",
      "Ambientes organizados e funcionais",
      "Decoracao que reflete personalidade",
      "Transformar ambientes sem reforma",
      "Casa digna de Instagram",
    ],
    objeções: ["Decoracao e cara", "Não tenho aptidao pra isso", "Alugo e não posso mudar nada", "Não sei por onde comecar"],
    metricas: ["investimento vs impacto visual", "funcionalidade", "aproveitamento de espaco", "satisfação com ambiente"],
    vocabulario: ["minimalismo", "escandinavo", "industrial", "boho", "feng shui", "paleta de cores", "ponto focal", "organização funcional"],
    subnichos: ["Apartamentos pequenos", "DIY e faca você mesmo", "Organizacao", "Design de interiores", "Home office", "Paisagismo"],
    tiposConteudoTop: ["Antes e depois com pouco investimento", "DIY que transforma o ambiente", "Truque de organização", "Tour pelo meu espaco", "Erro de decoracao que você comete"],
  },
  "Direito / Advocacia": {
    dores: [
      "Clientes que não valorizam o trabalho do advogado",
      "Dificuldade em captar clientes na internet",
      "Honorarios defasados e negociação dificil",
      "Excesso de trabalho e pouco lucro",
      "Não saber usar redes sociais respeitando a OAB",
      "Concorrencia desleal de advogados que cobram menos",
    ],
    desejos: [
      "Escritorio com carteira de clientes sólida",
      "Autoridade reconhecida na area de atuacao",
      "Honorarios justos e clientes que pagam em dia",
      "Marketing juridico etico e eficiente",
      "Equilibrio entre vida profissional e pessoal",
    ],
    objeções: ["OAB proibe publicidade", "Direito e muito tradicional pra redes sociais", "Meus clientes não estão no Instagram"],
    metricas: ["número de clientes", "ticket medio", "taxa de conversão de consultas", "recorrencia", "NPS"],
    vocabulario: ["marketing juridico", "inbound", "consultoria online", "provimento 205", "autoridade digital", "nicho juridico"],
    subnichos: ["Trabalhista", "Previdenciario", "Tributario", "Familia", "Criminal", "Empresarial", "Digital"],
    tiposConteudoTop: ["Direito que você não sabia que tinha", "O que fazer quando X acontece", "Mito juridico desvendado", "Mudanca na lei que te afeta", "Caso real (sem identificacao)"],
  },
  "Saude / Medicina": {
    dores: [
      "Pacientes que seguem Dr. Google ao inves do medico",
      "Dificuldade em captar pacientes pela internet",
      "Falta de tempo pra produzir conteúdo",
      "Receio de ser julgado pelos colegas",
      "CFM restritivo com publicidade medica",
      "Pacientes que não aderem ao tratamento",
    ],
    desejos: [
      "Agenda cheia de pacientes qualificados",
      "Ser referência na especialidade",
      "Educar a populacao sobre saude",
      "Consultorio com faturamento previsível",
      "Impacto social atraves da medicina",
    ],
    objeções: ["CFM não permite publicidade", "Medicina e muito seria pra rede social", "Não tenho tempo", "Tenho vergonha de aparecer"],
    metricas: ["número de consultas", "taxa de retorno", "satisfação do paciente", "alcance do conteúdo", "NPS"],
    vocabulario: ["medicina baseada em evidencia", "prevenção", "promoção de saude", "adesao terapeutica", "humanizacao", "telemedicina"],
    subnichos: ["Dermatologia", "Nutrologia", "Ortopedia", "Ginecologia", "Pediatria", "Psiquiatria", "Medicina integrativa"],
    tiposConteudoTop: ["Mito vs Verdade sobre saude", "Sinal de que você precisa procurar um medico", "Habito simples pra prevenir X", "Como funciona o exame X", "Alimento que ajuda em X"],
  },
  "Fotografia": {
    dores: [
      "Fotos que não ficam como imagina",
      "Não sabe usar a camera além do automático",
      "Edicao que fica artificial demais",
      "Dificuldade em encontrar clientes",
      "Cobrar barato e trabalhar muito",
      "Não sabe se posicionar no mercado",
    ],
    desejos: [
      "Dominar luz e composicao naturalmente",
      "Viver de fotografia com dignidade",
      "Estilo fotográfico único e reconhecivel",
      "Clientes que pagam o valor justo",
      "Portfolio que gera convites automaticamente",
    ],
    objeções: ["Camera boa e muito cara", "O mercado está saturado", "Celular já faz fotos boas", "Não tenho talento artistico"],
    metricas: ["sessoes por mes", "ticket medio", "taxa de indicação", "portfolio views", "conversão de orcamentos"],
    vocabulario: ["golden hour", "composicao", "regra dos tercos", "bokeh", "RAW", "Lightroom", "abertura", "ISO", "velocidade do obturador"],
    subnichos: ["Casamento", "Newborn", "Produto", "Moda", "Paisagem", "Street photography", "Retratos"],
    tiposConteudoTop: ["Antes e depois da edicao", "Foto com celular vs camera", "Truque de iluminação", "Bastidor do ensaio", "Preset gratis"],
  },
  "Musica": {
    dores: [
      "Não sabe por onde comecar a estudar musica",
      "Dificuldade em manter a pratica consistente",
      "Não consegue tocar e cantar ao mesmo tempo",
      "Vergonha de tocar na frente de outras pessoas",
      "Teoria musical parece muito complicada",
      "Não sabe como ganhar dinheiro com musica",
    ],
    desejos: [
      "Tocar qualquer musica de ouvido",
      "Se apresentar com confiança",
      "Viver de musica profissionalmente",
      "Compor suas proprias musicas",
      "Dominar teoria de forma pratica",
    ],
    objeções: ["Não tenho talento", "Já estou velho pra aprender", "Não tenho instrumento bom", "Não tenho tempo pra praticar"],
    metricas: ["horas de pratica", "musicas aprendidas", "nível tecnico", "apresentacoes", "alunos"],
    vocabulario: ["tom", "acorde", "escala", "ritmo", "compasso", "cifra", "tablatura", "harmonia", "melodia", "improvisacao"],
    subnichos: ["Violao", "Piano", "Canto", "Producao musical", "Ukulele", "Bateria", "Teoria musical"],
    tiposConteudoTop: ["Musica fácil pra iniciante", "Truque que muda tudo", "Exercicio de X minutos", "Cover com dica tecnica", "Progresso de 30 dias"],
  },
  "Gastronomia": {
    dores: [
      "Quer empreender com comida mas não sabe comecar",
      "Não sabe precificar pratos e bolos",
      "Dificuldade em escalar produção",
      "Clientes que acham caro e não valorizam",
      "Falta de clientes consistente",
      "Cozinha amadora sem estrutura profissional",
    ],
    desejos: [
      "Faturar alto com comida caseira",
      "Ser reconhecido pela qualidade dos pratos",
      "Restaurante proprio ou delivery de sucesso",
      "Menu que vende sozinho",
      "Marca forte no segmento de alimentação",
    ],
    objeções: ["Comida da pouco lucro", "Não tenho CNPJ", "Não sou formado em gastronomia", "Mercado saturado"],
    metricas: ["faturamento mensal", "custo por prato", "margem de lucro", "pedidos por dia", "ticket medio"],
    vocabulario: ["food cost", "mise en place", "ficha tecnica", "APPCC", "harmonizacao", "sazonalidade", "menu engineering"],
    subnichos: ["Confeitaria artesanal", "Hamburgueria", "Marmita fit", "Catering", "Food truck", "Padaria artesanal"],
    tiposConteudoTop: ["Receita com custo de R$X", "Bastidores da cozinha", "Dica de precificação", "Antes e depois do prato", "Hack de produção"],
  },
  "Psicologia": {
    dores: [
      "Recem-formado sem clientes",
      "Dificuldade em cobrar consulta no valor justo",
      "Não sabe como divulgar sem ferir a etica",
      "Burnout do proprio psicologo",
      "Pacientes que desistem do processo terapeutico",
      "Transição para atendimento online",
    ],
    desejos: [
      "Agenda lotada de pacientes ideais",
      "Reconhecimento como referência na area",
      "Faturamento que dignifica a profissão",
      "Impactar mais pessoas com psicoeducacao",
      "Equilibrio entre atendimento e vida pessoal",
    ],
    objeções: ["CFP tem regras rigorosas", "Psicologo não pode fazer publicidade", "Psicologia e coisa seria, não e pra rede social"],
    metricas: ["pacientes ativos", "taxa de retorno", "satisfação", "alcance de conteúdo psicoeducativo"],
    vocabulario: ["TCC", "psicanalise", "psicoeducacao", "acolhimento", "setting terapeutico", "transferencia", "escuta ativa", "regulacao emocional"],
    subnichos: ["Ansiedade", "Depressao", "Terapia de casal", "Psicologia infantil", "Neuropsicologia", "Psicologia organizacional"],
    tiposConteudoTop: ["Diferenca entre X e Y emocional", "Sinal de que você precisa de terapia", "Tecnica pratica de regulacao emocional", "Mito da psicologia", "O que acontece na terapia"],
  },
  "Arquitetura": {
    dores: [
      "Clientes que não entendem o valor do projeto",
      "Concorrencia com pedreiros que 'também projetam'",
      "Dificuldade em precificar projetos",
      "Obras que não saem como o projeto",
      "Captacao de clientes de alto padrao",
      "Falta de reconhecimento da profissão",
    ],
    desejos: [
      "Portfolio que atrai clientes de alto padrao",
      "Projetos autorais reconhecidos",
      "Faturamento consistente e previsível",
      "Ser procurado ao inves de procurar clientes",
      "Impactar a qualidade de vida das pessoas",
    ],
    objeções: ["Arquiteto e muito caro", "Consigo fazer com o pedreiro", "Só preciso pra regularizar", "Não tenho orcamento pra projeto"],
    metricas: ["projetos por mes", "ticket medio", "taxa de conversão", "satisfação do cliente", "indicacoes"],
    vocabulario: ["layout", "ergonomia", "sustentabilidade", "BIM", "render", "briefing", "aprovacao na prefeitura", "AVCB"],
    subnichos: ["Residencial", "Comercial", "Interiores", "Paisagismo", "Restauro", "Sustentavel"],
    tiposConteudoTop: ["Antes e depois do projeto", "Tour pela obra", "Erro que encarece a reforma", "Material que faz diferença", "Planta baixa explicada"],
  },
  "Estetica": {
    dores: [
      "Procedimento que não deu o resultado esperado",
      "Medo de procedimentos invasivos",
      "Não sabe qual procedimento e certo pro seu caso",
      "Autoestima baixa por questoes esteticas",
      "Gastar dinheiro em tratamento ineficaz",
      "Profissional que não sabe captar clientes online",
    ],
    desejos: [
      "Aparencia natural e rejuvenescida",
      "Resultados visíveis sem cirurgia",
      "Protocolo personalizado para cada caso",
      "Confianca ao se olhar no espelho",
      "Agenda cheia de pacientes de alto ticket",
    ],
    objeções: ["E muito caro", "Tenho medo de ficar artificial", "Não sei se funciona de verdade", "Tenho medo de agulha"],
    metricas: ["número de sessoes", "satisfação do paciente", "taxa de retorno", "faturamento por protocolo", "NPS"],
    vocabulario: ["harmonizacao facial", "bioestimulador", "preenchimento", "toxina botulinica", "peeling", "microagulhamento", "LED", "radiofrequência"],
    subnichos: ["Harmonizacao facial", "Corporal", "Depilacao a laser", "Micropigmentacao", "Limpeza de pele", "Nail design"],
    tiposConteudoTop: ["Antes e depois real", "Como funciona o procedimento X", "Mito da estetica", "Cuidados pos-procedimento", "Protocolo que mais faco"],
  },
};

export const DEFAULT_NICHO: NichoData = {
  dores: [
    "Não sabe por onde comecar no {nicho}",
    "Sente que está ficando para tras da concorrência",
    "Falta de resultado apesar do esforco constante",
    "Não tem clareza do caminho certo a seguir",
    "Informacao demais e acao de menos",
    "Dificuldade em se diferenciar no mercado",
    "Não consegue manter consistência",
    "Investe tempo e dinheiro sem retorno claro",
    "Sindrome do impostor trava o crescimento",
    "Não sabe como transformar conhecimento em renda",
  ],
  desejos: [
    "Ser referência reconhecida em {nicho}",
    "Viver do que ama com estabilidade financeira",
    "Ter clareza total do que fazer e como fazer",
    "Resultados tangíveis e metricas comprovadas",
    "Liberdade de tempo e localizacao",
    "Impactar a vida de outras pessoas positivamente",
    "Crescimento constante e sustentável",
  ],
  objeções: [
    "Não tenho tempo",
    "Não tenho dinheiro pra investir agora",
    "Já tentei e não funcionou",
    "O mercado está saturado",
    "Não sou bom o suficiente",
    "Preciso de resultados rápidos",
  ],
  metricas: ["faturamento", "clientes ativos", "engajamento", "alcance", "satisfação"],
  vocabulario: ["estratégia", "posicionamento", "autoridade", "conversão", "branding", "proposta de valor"],
  subnichos: [],
  tiposConteudoTop: ["Tutorial prático", "Erro comum a evitar", "Mito desvendado", "Passo a passo simplificado", "História de transformacao"],
};

export const ESTRUTURAS_REEL = [
  {
    nome: "Gancho + Lista",
    descricao: "Abre com gancho forte e entrega 3-5 dicas rápidas",
    estrutura: `ABERTURA (0-2s): Gancho de impacto com texto na tela
PONTO 1 (2-10s): Primeira dica com explicação rápida
PONTO 2 (10-18s): Segunda dica com exemplo prático
PONTO 3 (18-26s): Terceira dica com prova ou dado
FECHAMENTO (26-30s): CTA + texto "Salva pra depois"`,
  },
  {
    nome: "Storytelling Rápido",
    descricao: "Conta uma mini-história com comeco, meio e fim",
    estrutura: `SETUP (0-5s): "Eu estava [situação ruim]..."
CONFLITO (5-15s): "Ate que descobri que [revelacao]..."
CLIMAX (15-25s): "E quando apliquei isso, [resultado]..."
DESFECHO (25-30s): "Se você quer o mesmo, [CTA]"`,
  },
  {
    nome: "Mito vs Realidade",
    descricao: "Quebra uma crença popular com fatos",
    estrutura: `MITO (0-5s): "Todo mundo acha que [crença popular]"
REALIDADE (5-15s): "Mas a verdade e que [fato surpreendente]"
PROVA (15-25s): "[Dado, estudo ou experiência que comprova]"
CTA (25-30s): "Compartilha com alguém que ainda acredita nisso"`,
  },
  {
    nome: "POV/Situacao",
    descricao: "Coloca o espectador na situação pra gerar identificacao",
    estrutura: `POV (0-3s): "POV: você [situação específica do publico]"
PROBLEMA (3-10s): "E percebe que [dor intensificada]"
VIRADA (10-20s): "Ate que descobre [solução/método]"
RESULTADO (20-30s): "[Transformacao + CTA]"`,
  },
  {
    nome: "Antes vs Depois",
    descricao: "Contraste visual e narrativo de transformacao",
    estrutura: `ANTES (0-10s): Mostra a realidade antes — números, visual, emoção
TRANSICAO (10-12s): Corte ou transição visual marcante
DEPOIS (12-22s): Mostra o resultado — números, visual, emoção
COMO (22-30s): "Quer saber como? [CTA]"`,
  },
  {
    nome: "Resposta a Pergunta",
    descricao: "Responde uma dúvida real da audiência com autoridade",
    estrutura: `PERGUNTA (0-3s): "Me perguntaram: [pergunta real da audiência]"
CONTEXTO (3-10s): "Essa e a dúvida mais comum de [publico]"
RESPOSTA (10-25s): Resposta detalhada com exemplo prático
CTA (25-30s): "Manda sua pergunta nos comentários"`,
  },
];

export const ESTRUTURAS_CARROSSEL = [
  {
    nome: "Educativo (Passo a Passo)",
    estrutura: [
      "CAPA: Titulo chamativo + gancho visual forte",
      "SLIDE 2: Contexto — por que isso importa agora",
      "SLIDE 3: Passo 1 — acao concreta com exemplo",
      "SLIDE 4: Passo 2 — próxima acao com dica extra",
      "SLIDE 5: Passo 3 — acao final com resultado esperado",
      "SLIDE 6: Erro comum que as pessoas cometem nesse processo",
      "SLIDE 7: Resumo visual dos 3 passos",
      "SLIDE 8: CTA — Salva, compartilha, comenta, link na bio",
    ],
  },
  {
    nome: "Lista de Erros",
    estrutura: [
      "CAPA: 'X erros que [publico] comete em [nicho]'",
      "SLIDE 2: Erro 1 + por que e um problema + como corrigir",
      "SLIDE 3: Erro 2 + impacto negativo + alternativa",
      "SLIDE 4: Erro 3 + consequência real + solução pratica",
      "SLIDE 5: Erro 4 + exemplo do dia a dia + correcao",
      "SLIDE 6: Erro 5 + dado/estatistica + o que fazer",
      "SLIDE 7: O caminho certo resumido",
      "SLIDE 8: CTA + oferta ou link",
    ],
  },
  {
    nome: "Framework/Método",
    estrutura: [
      "CAPA: Nome do método/framework + promessa",
      "SLIDE 2: Para quem serve e por que funciona",
      "SLIDE 3: Etapa 1 do framework com explicação",
      "SLIDE 4: Etapa 2 com exemplo prático",
      "SLIDE 5: Etapa 3 com dica de implementacao",
      "SLIDE 6: Etapa 4 com resultado esperado",
      "SLIDE 7: Caso real ou prova social",
      "SLIDE 8: CTA — aplique hoje e me conta o resultado",
    ],
  },
  {
    nome: "Mitos e Verdades",
    estrutura: [
      "CAPA: 'Mitos e Verdades sobre [tema]'",
      "SLIDE 2: Mito 1 desvendado com a verdade real",
      "SLIDE 3: Mito 2 com explicação do por que e falso",
      "SLIDE 4: Mito 3 com dado ou estudo que comprova",
      "SLIDE 5: Verdade surpreendente que poucos sabem",
      "SLIDE 6: Como aplicar essas verdades na pratica",
      "SLIDE 7: Resumo rápido: o que e mito e o que e real",
      "SLIDE 8: CTA + convite para aprofundar",
    ],
  },
  {
    nome: "Storytelling Visual",
    estrutura: [
      "CAPA: Frase de impacto que gera curiosidade",
      "SLIDE 2: O cenário inicial — antes da transformacao",
      "SLIDE 3: O ponto de virada — o que aconteceu",
      "SLIDE 4: A descoberta — o insight ou método",
      "SLIDE 5: A implementacao — o que fez de diferente",
      "SLIDE 6: O resultado — números e mudanças reais",
      "SLIDE 7: A licao — o aprendizado principal",
      "SLIDE 8: CTA — sua vez de viver essa transformacao",
    ],
  },
];

export const ESTRUTURAS_STORY = [
  {
    nome: "Sequência de Engajamento",
    stories: [
      "STORY 1 (Enquete): Pergunta binaria sobre a dor — 'Você já passou por isso?'",
      "STORY 2 (Contexto): Compartilha experiência pessoal breve",
      "STORY 3 (Valor): Dica pratica rápida com texto na tela",
      "STORY 4 (Prova): Print de resultado ou depoimento",
      "STORY 5 (CTA): Convite para DM ou link na bio",
    ],
  },
  {
    nome: "Bastidores + Venda Natural",
    stories: [
      "STORY 1 (Bastidor): Mostra a rotina real do dia",
      "STORY 2 (Processo): Como está trabalhando em algo novo",
      "STORY 3 (Insight): Compartilha um aprendizado do momento",
      "STORY 4 (Conexao): Pergunta para a audiência opinar",
      "STORY 5 (Oferta): Mencao natural ao produto/servico",
    ],
  },
  {
    nome: "Mini-aula em Stories",
    stories: [
      "STORY 1 (Gancho): 'Vou te ensinar X em 60 segundos'",
      "STORY 2 (Conceito): Explicacao rápida do que e e por que importa",
      "STORY 3 (Passo 1): Primeira acao pratica",
      "STORY 4 (Passo 2): Segunda acao com exemplo",
      "STORY 5 (Passo 3): Terceira acao + resultado esperado",
      "STORY 6 (CTA): 'Quer o guia completo? Me manda OI'",
    ],
  },
  {
    nome: "Prova Social + Urgencia",
    stories: [
      "STORY 1 (Depoimento): Print ou video de cliente satisfeito",
      "STORY 2 (Resultado): Números e transformacao real",
      "STORY 3 (Bastidor): Como esse resultado foi possível",
      "STORY 4 (Oferta): Apresentacao do produto/servico",
      "STORY 5 (Urgencia): Prazo ou vagas limitadas",
      "STORY 6 (CTA): Link direto ou instrucao de como comprar",
    ],
  },
];

export const ESTRUTURAS_LEGENDA = [
  {
    nome: "PAS (Problema-Agitação-Solução)",
    estrutura: `[GANCHO — 1 linha de impacto]

Eu sei que você [descreva o problema de forma específica].

E o pior e que [agite a dor — consequências de não resolver]:
- [consequência 1]
- [consequência 2]
- [consequência 3]

Mas não precisa ser assim.

[Apresente a solução de forma clara e específica]

[Explique como funciona em 2-3 frases]

[PROVA SOCIAL — resultado, número ou depoimento]

[CTA — acao clara e unica]

.
.
.
[3-5 hashtags de nicho]`,
  },
  {
    nome: "Storytelling Pessoal",
    estrutura: `[GANCHO — frase que gera curiosidade sobre a historia]

[Situacao inicial — contexto emocional do momento]

[O conflito — o que deu errado ou o desafio enfrentado]

[A virada — o insight, a decisão ou a descoberta]

[O resultado — onde isso levou e o que mudou]

[A licao — o aprendizado universal que o publico pode aplicar]

[CTA — incentivo para compartilhar ou comentar]

.
.
.
[3-5 hashtags]`,
  },
  {
    nome: "Lista de Valor",
    estrutura: `[GANCHO — promessa específica do que vai entregar]

[Contexto breve — por que esse assunto importa agora]

1. [Item 1 — dica, ferramenta ou insight com mini-explicação]
2. [Item 2 — acao pratica com exemplo rápido]
3. [Item 3 — ponto surpreendente ou contra-intuitivo]
4. [Item 4 — dica avancada para quem já pratica]
5. [Item 5 — resumo ou ponto bônus]

[Fechamento com insight final]

[CTA — salvar para referência futura]

.
.
.
[3-5 hashtags]`,
  },
  {
    nome: "Autoridade + Oferta",
    estrutura: `[GANCHO — afirmacao forte baseada em experiência]

[Credencial sutil — por que você pode falar sobre isso]

[Ensino — compartilhe 1-2 insights profundos sobre o tema]

[Prova — resultado pessoal ou de clientes]

[Transição natural para a oferta]

[Apresentacao do produto/servico como extensão do valor]

[Beneficios específicos e tangíveis]

[CTA direto — como adquirir/saber mais]

.
.
.
[3-5 hashtags]`,
  },
];

export function getNichoData(nicho: string): NichoData {
  if (NICHOS_DATABASE[nicho]) {
    const source = NICHOS_DATABASE[nicho];
    return {
      dores: [...source.dores],
      desejos: [...source.desejos],
      objeções: [...source.objeções],
      metricas: [...source.metricas],
      vocabulario: [...source.vocabulario],
      subnichos: [...source.subnichos],
      tiposConteudoTop: [...source.tiposConteudoTop],
    };
  }
  return {
    dores: DEFAULT_NICHO.dores.map(d => d.replace(/\{nicho\}/g, nicho)),
    desejos: DEFAULT_NICHO.desejos.map(d => d.replace(/\{nicho\}/g, nicho)),
    objeções: [...DEFAULT_NICHO.objeções],
    metricas: [...DEFAULT_NICHO.metricas],
    vocabulario: [...DEFAULT_NICHO.vocabulario],
    subnichos: [...DEFAULT_NICHO.subnichos],
    tiposConteudoTop: [...DEFAULT_NICHO.tiposConteudoTop],
  };
}

export const TOM_ADAPTACOES: Record<string, { abertura: string; estilo: string; vocabulario: string }> = {
  "Profissional": {
    abertura: "Direto e objetivo. Sem rodeios.",
    estilo: "Linguagem clara, dados concretos, tom de especialista confiável. Evite gírias e informalidades.",
    vocabulario: "Utilize termos tecnicos do nicho, citacoes de referência e dados de mercado.",
  },
  "Descontraido": {
    abertura: "Leve e acessível. Como se estivesse conversando com um amigo.",
    estilo: "Linguagem informal, humor sutil, exemplos do dia a dia. Pode usar gírias leves e analogias pop.",
    vocabulario: "Fale como gente. Troque palavras dificeis por alternativas simples e cotidianas.",
  },
  "Provocador": {
    abertura: "Desafiador e ousado. Questiona o status quo.",
    estilo: "Frases de impacto, perguntas retóricas, afirmacoes que geram debate. Tom confiante e ousado.",
    vocabulario: "Use palavras fortes: pare, chega, mentira, verdade, erro. Crie tensao e curiosidade.",
  },
  "Inspirador": {
    abertura: "Motivador e visionario. Faz a pessoa acreditar que pode.",
    estilo: "Histórias de superacao, visao de futuro, foco no potencial. Tom caloroso e encorajador.",
    vocabulario: "Palavras de poder: transformacao, potencial, jornada, conquista, propósito, impacto.",
  },
  "Educativo": {
    abertura: "Informativo e didático. Ensina de forma clara.",
    estilo: "Explicacoes passo a passo, exemplos práticos, analogias simples. Tom de professor paciente.",
    vocabulario: "Termos tecnicos sempre explicados. Use 'ou seja', 'na pratica', 'por exemplo' para clareza.",
  },
  "Empatico": {
    abertura: "Acolhedor e compreensivo. Mostra que entende a dor.",
    estilo: "Validacao emocional, escuta ativa, vulnerabilidade genuína. Tom de quem já passou pelo mesmo.",
    vocabulario: "Use 'eu entendo', 'eu também já passei por isso', 'nao está sozinho', 'tudo bem sentir isso'.",
  },
  "Divertido": {
    abertura: "Leve e bem-humorado. Entretem enquanto ensina.",
    estilo: "Humor, memes, analogias engracadas, situacoes cotidianas com twist comico. Tom irreverente.",
    vocabulario: "Girias, trocadilhos, referências pop. Evite ser ofensivo, mantenha o humor inteligente.",
  },
  "Autoritario": {
    abertura: "Firme e determinado. Fala com convicçao absoluta.",
    estilo: "Imperativo, direto, sem espaco para dúvida. Tom de quem já provou o que diz.",
    vocabulario: "Faca, pare, comece, decida. Verbos no imperativo. Afirmacoes categóricas sem 'talvez' ou 'acho'.",
  },
};

export const HASHTAGS_POR_NICHO: Record<string, string[]> = {
  "Marketing Digital": ["#marketingdigital", "#socialmedia", "#digitalmarketing", "#conteúdodigital", "#empreendedorismodigital", "#copywriting", "#trafegopago", "#infoproduto", "#dicasdemark", "#marketingdeconteúdo"],
  "Fitness / Academia": ["#fitness", "#treino", "#academia", "#vidasaudável", "#musculacao", "#fitnessmotivation", "#treinoemcasa", "#dieta", "#bodybuilding", "#saude"],
  "Empreendedorismo": ["#empreendedorismo", "#negócios", "#startup", "#empreendedor", "#business", "#mindsetempreendedor", "#gestão", "#inovacao", "#liderança", "#sucesso"],
  "Finanças Pessoais": ["#finanças", "#educacaofinanceira", "#investimentos", "#dinheiro", "#rendapassiva", "#poupanca", "#bolsadevalores", "#liberdadefinanceira", "#finançaspessoais", "#economia"],
  default: ["#conteúdo", "#estratégia", "#dicasdodia", "#aprendizado", "#crescimento", "#resultado", "#transformacao", "#conhecimento", "#motivação", "#sucesso"],
};

export function getHashtags(nicho: string, extra: string[] = [], config?: { maxNicho?: number; maxCustom?: number; maxTotal?: number }): string[] {
  const maxNicho = config?.maxNicho ?? 5;
  const maxCustom = config?.maxCustom ?? 3;
  const maxTotal = config?.maxTotal ?? 10;
  const base = HASHTAGS_POR_NICHO[nicho] || HASHTAGS_POR_NICHO["default"];
  const custom = extra.map(e => `#${e.replace(/\s+/g, "").replace(/\//g, "").toLowerCase()}`);
  const combined = [...new Set([...base.slice(0, maxNicho), ...custom.slice(0, maxCustom)])];
  return combined.slice(0, maxTotal);
}
