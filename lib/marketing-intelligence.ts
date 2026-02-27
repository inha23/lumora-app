export const NEUROMARKETING = {
  principios: {
    sistemaLimbico: {
      nome: "Ativação do Sistema Limbico",
      descrição: "Decisões de compra são emocionais (sistema limbico) e justificadas racionalmente (neocortex). Sempre ative emoção ANTES de apresentar lógica.",
      aplicação: [
        "Comece com dor ou desejo intenso, nunca com features",
        "Use imagens mentais vividas que ativem os sentidos",
        "Apresente a transformação emocional antes do produto",
        "Palavras sensoriais: imagine, sinta, visualize, perceba",
      ],
    },
    dopamina: {
      nome: "Loops de Dopamina",
      descrição: "O cérebro libera dopamina com antecipação de recompensa, não com a recompensa em si. Crie expectativa progressiva.",
      aplicação: [
        "Prometa uma revelação no final do conteúdo",
        "Use contagem regressiva e teasers",
        "Revele informação em camadas progressivas",
        "Crie cliffhangers entre conteúdos",
        "Faça o público desejar a próxima peça de conteúdo",
      ],
    },
    aversaoPerda: {
      nome: "Aversao a Perda (Kahneman & Tversky)",
      descrição: "Pessoas sentem a dor da perda 2.5x mais intensamente que o prazer do ganho. Enquadre benefícios como evitação de perda.",
      aplicação: [
        "O que você PERDE ao não agir agora",
        "Quanto custa cada dia sem essa solução",
        "Enquadre como proteção, não como compra",
        "Use: 'Você esta perdendo X por dia sem isso'",
        "Compare o custo da inação vs o investimento",
      ],
    },
    âncoragem: {
      nome: "Efeito Ancoragem",
      descrição: "O primeiro número que alguém ve âncora todas as avaliações subsequentes. Ancore alto, depois revele o preço real.",
      aplicação: [
        "Mostre o valor total primeiro (ex: R$5.000 de valor)",
        "Depois revele o preço real como fração",
        "Compare com alternativas mais caras",
        "Use: 'Clientes pagam R$X por consulta, aqui você tem acesso por R$Y/mes'",
      ],
    },
    priming: {
      nome: "Priming Cognitivo",
      descrição: "Estímulos anteriores influenciam decisões posteriores inconscientemente. Pre-condicione a mente antes da oferta.",
      aplicação: [
        "Conte uma história de sucesso ANTES de apresentar o produto",
        "Use cores, palavras e imagens alinhadas com o resultado desejado",
        "Faça perguntas que levem a resposta 'sim' antes do CTA",
        "Crie conteúdo educativo que naturalmente direciona para sua solução",
      ],
    },
    neuroniosEspelho: {
      nome: "Neuronios Espelho",
      descrição: "O cérebro simula internamente o que ve nos outros. Mostre pessoas vivendo a transformação para ativar desejo.",
      aplicação: [
        "Mostre clientes reais na transformação (antes/depois)",
        "Use linguagem em primeira pessoa: 'Quando EU fiz isso...'",
        "Videos com expressoes faciais genuinas de satisfação",
        "Crie identificação: 'Se você e como eu era...'",
      ],
    },
    viesConfirmação: {
      nome: "Vies de Confirmação",
      descrição: "Pessoas buscam informações que confirmam o que ja acreditam. Alinha-se com crencas existentes antes de desafiar.",
      aplicação: [
        "Valide a experiência do público primeiro",
        "Use: 'Você ja percebeu que...' antes de introduzir nova ideia",
        "Confirme frustração antes de apresentar solução",
        "Alinhe com valores e identidade do público-alvo",
      ],
    },
    escassezNeurológical: {
      nome: "Escassez Neurológica",
      descrição: "Recursos escassos ativam a amigdala (medo) e aumentam valor percebido. Escassez real > artificial.",
      aplicação: [
        "Limite genuino de vagas/unidades",
        "Prazo real de encerramento",
        "Edicao limitada com justificativa lógica",
        "Mostra contagem regressiva de vagas restantes",
      ],
    },
  },
  viesesCognitivos: {
    efeitoEnquadramento: "Mesma informação apresentada de formas diferentes gera decisões diferentes. '90% de sucesso' > '10% de falha'.",
    efeitoHalo: "Uma impressão positiva em uma área influencia todas as outras. Autoridade em um tema transfere para credibilidade geral.",
    paradoxoEscolha: "Mais opções = mais paralisia. Limite opções a 3 no maximo. Destaque a recomendada.",
    efeitoDotação: "Pessoas valorizam mais o que ja possuem. Ofereca trials, amostras, acesso temporario.",
    efeitoIKEA: "Pessoas valorizam mais o que ajudam a construir. Envolva o cliente no processo.",
    custoAfundado: "Investimento ja feito motiva continuar. Mostre o progresso ja conquistado.",
    viesStatusQuo: "Preferencia por manter as coisas como estao. Mostre que NAO mudar é a opcao mais arriscada.",
    facilidadeCognitiva: "Informação facil de processar parece mais verdadeira. Simplifique mensagens. Use repeticao.",
    efeitoManada: "Decisões são influenciadas pelo que os outros fazem. Mostre números de clientes, depoimentos em massa.",
    recenciaPrimazia: "Pessoas lembram do primeiro e último item de uma lista. Coloque benefícios principais no início e fim.",
  },
};

export const STORYBRAND = {
  descrição: "Framework de Donald Miller. O cliente é o HEROI, você é o GUIA. Nunca se posicione como herói.",
  framework: {
    personagem: {
      etapa: 1,
      nome: "Personagem (Heroi)",
      descrição: "O cliente é o herói da história. Identifique o que ele QUER.",
      perguntas: [
        "O que meu cliente quer alcançar?",
        "Qual é o desejo primario que motiva ele?",
        "O que ele procura quando encontra minha marca?",
      ],
      instrução: "Defina UM desejo claro e simples. Nao complique. Ex: 'Vender mais pelo Instagram' não 'Construir uma presença digital omnichannel integrada'.",
    },
    problema: {
      etapa: 2,
      nome: "Problema (Vilao)",
      descrição: "Todo herói enfrenta um vilao. O problema tem 3 niveis.",
      niveis: {
        externo: "O problema pratico e tangivel que o cliente enfrenta",
        interno: "A frustração emocional que o problema causa",
        filosofico: "Por que isso e fundamentalmente INJUSTO",
      },
      instrução: "O vilao nunca é o cliente. E uma forca externa (algoritmo, mercado, desinformação). Personifique o problema.",
    },
    guia: {
      etapa: 3,
      nome: "Guia (Voce)",
      descrição: "O guia mostra EMPATIA e AUTORIDADE. Empatia primeiro, autoridade depois.",
      elementos: {
        empatia: "Mostre que entende a dor: 'Eu sei como e frustrante...'",
        autoridade: "Prove competência: resultados, números, depoimentos, experiência",
      },
      instrução: "Nunca se posicione como herói. Você é o Yoda, não o Luke. Empatia ANTES de credenciais.",
    },
    plano: {
      etapa: 4,
      nome: "Plano",
      descrição: "De ao herói um caminho claro com 3-4 passos simples.",
      tipos: {
        processo: "3 passos simples para chegar ao resultado (ex: 1. Agende, 2. Receba o plano, 3. Execute)",
        acordo: "Compromissos que você faz para eliminar medo (ex: Garantia de 30 dias)",
      },
      instrução: "Maximo 4 passos. Nomeie cada passo com verbo de ação. Simplifique ao extremo.",
    },
    chamadaAcao: {
      etapa: 5,
      nome: "Chamada para Acao",
      descrição: "Dois tipos de CTA: direto e transitorio.",
      tipos: {
        direto: "Botao de compra claro e direto: 'Comece agora', 'Quero minha vaga'",
        transitorio: "Oferece valor gratuito antes: 'Baixe o guia gratis', 'Assista a aula'",
      },
      instrução: "Sempre tenha UM CTA direto principal. CTAs transitorios capturam quem ainda não esta pronto.",
    },
    evitarFracasso: {
      etapa: 6,
      nome: "Evitar Fracasso",
      descrição: "Mostre o que acontece se o herói NAO agir. Ative aversao a perda.",
      instrução: "Pinte o cenário negativo de NAO tomar ação. Seja específico mas não manipulativo. Use dados reais.",
      exemplos: [
        "Sem estratégia, você continua postando sem vender",
        "Cada mes sem funil = milhares perdidos em leads desperdicados",
        "Seus concorrentes ja estao fazendo isso enquanto você hesita",
      ],
    },
    sucesso: {
      etapa: 7,
      nome: "Terminar em Sucesso",
      descrição: "Pinte o quadro da vida transformada APOS usar sua solução.",
      instrução: "Seja específico e sensorial. Nao diga 'tenha sucesso'. Diga 'acorde sem alarme, veja notificações de vendas no celular, tenha liberdade de horário'.",
      transformacoes: {
        status: "De onde para onde socialmente (de invisivel para referencia do nicho)",
        emocional: "De que sentimento para qual (de ansioso para confiante)",
        pratico: "Resultados tangiveis (de 0 vendas para 30 vendas/mes)",
      },
    },
  },
  oneLiner: {
    formula: "[Problema] + [Solução] + [Resultado]",
    exemplo: "A maioria dos empreendedores posta no Instagram sem estratégia e não vende. Nos criamos funis de conteúdo inteligente que transformam seguidores em clientes todos os dias.",
  },
};

export const COPYWRITING_MASTERS = {
  eugeneSchwartz: {
    nome: "Eugene Schwartz — Niveis de Consciencia",
    descrição: "O nivel de consciência do prospect determina TODA a abordagem de copy. Nao venda para quem não sabe que tem o problema.",
    niveis: [
      {
        nivel: 1,
        nome: "Inconsciente",
        descrição: "Nao sabe que tem o problema. Precisa de educação e pattern interrupt.",
        abordagem: "Conteudo viral que choca ou surpreende. Nunca mencione produto.",
        headline: "Use curiosidade pura. Ex: 'Por que 87% dos brasileiros estao perdendo dinheiro sem saber'",
        funnel: "TOFU extremo — reels virais, posts de conscientização",
      },
      {
        nivel: 2,
        nome: "Consciente do Problema",
        descrição: "Sabe que tem um problema mas não conhece soluções. Sente a dor.",
        abordagem: "Valide a dor, mostre que existe solução. Nao venda ainda.",
        headline: "Lidere com a dor. Ex: 'Cansado de postar todo dia e não vender nada?'",
        funnel: "TOFU/MOFU — carrosseis educativos, stories de identificação",
      },
      {
        nivel: 3,
        nome: "Consciente da Solução",
        descrição: "Sabe que existem soluções mas não conhece a SUA. Comparando opções.",
        abordagem: "Diferencie-se. Mostre por que sua abordagem e unica.",
        headline: "Destaque o mecanismo único. Ex: 'O método de 3 pilares que gera vendas no orgânico'",
        funnel: "MOFU — conteúdo de autoridade, cases, comparativos",
      },
      {
        nivel: 4,
        nome: "Consciente do Produto",
        descrição: "Conhece seu produto mas ainda não decidiu comprar. Precisa de empurrao.",
        abordagem: "Quebre objeções, mostre prova social, crie urgência.",
        headline: "Oferta direta. Ex: 'Ultimas 5 vagas para a mentoria de janeiro'",
        funnel: "BOFU — depoimentos, garantias, escassez real",
      },
      {
        nivel: 5,
        nome: "Mais Consciente",
        descrição: "Ja conhece tudo sobre voce. So precisa da oferta certa no momento certo.",
        abordagem: "Oferta irresistivel, bonus exclusivo, deadline real.",
        headline: "Va direto ao ponto. Ex: 'Para alunos da lista: 40% OFF so ate sexta'",
        funnel: "BOFU — email direto, remarketing, DM personalizada",
      },
    ],
  },
  garyHalbert: {
    nome: "Gary Halbert — Principios de Copy",
    principios: [
      "A headline e 80% do sucesso de qualquer peça de copy",
      "Escreva como se estivesse falando com UM amigo",
      "Beneficios vendem, features justificam a compra",
      "Uma grande ideia por peça de copy — nunca duas",
      "Primeiro parágrafo deve ser impossível de não ler",
      "Todo parágrafo deve fazer o leitor querer ler o próximo",
      "Use palavras de poder: gratis, novo, agora, voce, porque, segredo, revelado, descubra",
      "Escreva a oferta primeiro, depois o conteúdo que leva a ela",
      "Teste headlines antes de qualquer outra coisa",
      "O melhor copy do mundo não salva uma oferta ruim",
    ],
  },
  davidOgilvy: {
    nome: "David Ogilvy — Headlines que Vendem",
    formulas: [
      "Como [fazer algo desejado] sem [obstaculo temido]",
      "[Numero] maneiras de [benefício] que [público] precisa saber",
      "O segredo de [resultado] que [autoridades] não contam",
      "Por que [crenca comum] esta ERRADA (e o que fazer)",
      "Aviso: não [ação] ate ler isso",
      "[Resultado] em [tempo] — sem [sacrificio]",
      "A verdade sobre [topico controverso] que ninguem fala",
      "Você comete esses [número] erros em [area]?",
    ],
  },
  joeSugarman: {
    nome: "Joe Sugarman — Toboga Escorregadio",
    descrição: "Cada elemento do copy tem UM propósito: fazer a pessoa ler a PROXIMA frase. Crie uma 'toboga escorregadia' onde o leitor desliza inevitavelmente ate o CTA.",
    tecnicas: [
      "Primeira frase CURTA e intrigante (max 8 palavras)",
      "Crie curiosidade que so se resolve lendo mais",
      "Use transicoes suaves entre parágrafos",
      "Varie tamanho dos parágrafos (1 frase, depois 3, depois 1)",
      "Insira 'sementes de curiosidade': 'Mas o melhor vem agora...'",
      "Conte uma história que EXEMPLIFICA o benefício",
      "Cada subheadline deve funcionar sozinha como gancho",
    ],
  },
  rayEdwards: {
    nome: "Ray Edwards — Framework PASTOR",
    etapas: {
      P: "PROBLEMA — Identifique e articule a dor especifica do prospect",
      A: "AMPLIFICACAO — Amplifique as consequências de não resolver",
      S: "SOLUCAO + HISTORIA — Apresente a solução com uma história de transformação",
      T: "TRANSFORMACAO + TESTEMUNHO — Mostre resultados reais com prova social",
      O: "OFERTA — Apresente exatamente o que o prospect recebe",
      R: "RESPOSTA — De uma chamada para ação clara e urgente",
    },
  },
  claudeHopkins: {
    nome: "Claude Hopkins — Publicidade Cientifica",
    principios: [
      "Teste tudo. Opiniao não vale nada, dados valem tudo",
      "Uma razao e mais forte que mil adjetivos",
      "Especificidade vende: 'economize R$347/mes' > 'economize dinheiro'",
      "Ofereca algo util gratuitamente para iniciar o relacionamento",
      "Conte a história completa — quem le o suficiente para clicar, le o suficiente para comprar",
      "Cada anuncio deve ter um propósito mensuravel",
    ],
  },
};

export const PERSUASAO_AVANCADA = {
  aristoteles: {
    nome: "Aristoteles — Trio Retorico",
    elementos: {
      ethos: {
        descrição: "Credibilidade do comunicador. Sem ethos, nada mais funciona.",
        aplicação: [
          "Mostre resultados proprios ou de clientes",
          "Cite experiência e formação relevante",
          "Demonstre conhecimento tecnico do nicho",
          "Reconheca limitacoes (gera confianca)",
        ],
      },
      pathos: {
        descrição: "Apelo emocional. Emocao move a ação.",
        aplicação: [
          "Conte histórias com personagens reais",
          "Use linguagem sensorial e vivida",
          "Ative emocoes especificas: medo, esperanca, indignação, orgulho",
          "Crie identificação: 'Eu estava exatamente onde você esta'",
        ],
      },
      logos: {
        descrição: "Logica e evidencia. Justifica a decisao emocional.",
        aplicação: [
          "Use dados e estatisticas especificas",
          "Apresente argumentos em sequencia lógica",
          "Faça comparacoes claras (antes/depois, com/sem)",
          "Use analogias para simplificar conceitos complexos",
        ],
      },
    },
  },
  monroeSequence: {
    nome: "Sequencia Motivada de Monroe",
    descrição: "5 passos para persuadir qualquer audiencia a agir",
    etapas: [
      { nome: "Atenção", descrição: "Capture com fato chocante, pergunta ou história" },
      { nome: "Necessidade", descrição: "Mostre o problema e por que importa para ELE" },
      { nome: "Satisfação", descrição: "Apresente SUA solução e explique como funciona" },
      { nome: "Visualização", descrição: "Pinte o futuro COM e SEM a solução (contraste)" },
      { nome: "Acao", descrição: "De o próximo passo concreto e facil" },
    ],
  },
  cialdini7: {
    nome: "Robert Cialdini — 7 Principios de Influencia",
    principios: {
      reciprocidade: {
        descrição: "De algo de valor antes de pedir. Quanto mais inesperado e personalizado, mais poderoso.",
        aplicação: "Ofereca guia gratis, consultoria, aula aberta, template — ANTES de mencionar venda",
      },
      compromisso: {
        descrição: "Pequenos 'sim' levam a grandes 'sim'. Escada de compromisso.",
        aplicação: "Comece pedindo algo pequeno: curtir, comentar, salvar → depois seguir → depois clicar no link → depois comprar",
      },
      provaSocial: {
        descrição: "Pessoas fazem o que os outros fazem, especialmente os semelhantes.",
        aplicação: "Mostre números: '5.000 alunos', depoimentos de pessoas SEMELHANTES ao prospect, UGC",
      },
      autoridade: {
        descrição: "Especialistas são mais persuasivos. Sinais de autoridade multiplicam confianca.",
        aplicação: "Mencione resultados, aparicoes em midia, premios, certificacoes. Seja citado por outros",
      },
      afinidade: {
        descrição: "Compramos de quem gostamos. Semelhanca, elogios e cooperação geram afinidade.",
        aplicação: "Mostre sua vida real, vulnerabilidades, valores. Encontre pontos em comum com o público",
      },
      escassez: {
        descrição: "Recursos limitados são mais valiosos. Escassez REAL > artificial.",
        aplicação: "Limite vagas com justificativa. Prazos reais. Bonus temporarios. Nunca finja escassez",
      },
      unidade: {
        descrição: "Identidade compartilhada. 'Nos' e mais forte que 'eu e voce'.",
        aplicação: "Crie senso de tribo: 'Somos empreendedores', 'A comunidade Lumora'. Use linguagem inclusiva",
      },
    },
  },
  nlpPadroesPersuasão: [
    "Pressuposição: 'QUANDO você comecar' (assume que vai comecar, não SE)",
    "Duplo vinculo: 'Você prefere comecar hoje ou amanha?' (ambas opções levam a ação)",
    "Pacing e Leading: Concorde com 3 verdades obvias, depois introduza sua ideia",
    "Reframing: Mude o significado. 'Caro? E o investimento mais barato em transformação que existe'",
    "Ancoragem temporal: 'Daqui a 6 meses, você vai desejar ter comecado hoje'",
    "Linguagem sensorial: 'Imagine OUVIR a notificação de venda enquanto toma cafe'",
    "Future pacing: Faça o prospect viver mentalmente o resultado antes de comprar",
    "Pattern interrupt: Quebre o padrao esperado para capturar atenção total",
  ],
};

export const INTELIGENCIA_EMOCIONAL_VENDAS = {
  descrição: "Framework de Daniel Goleman aplicado a vendas e copy. EQ e mais importante que QI em vendas.",
  dimensoes: {
    autoconsciência: {
      nome: "Autoconsciência",
      emVendas: "Entenda seu proprio vies antes de vender. Nao projete suas crencas no cliente.",
      emCopy: [
        "Escreva a partir da perspectiva do CLIENTE, não da sua",
        "Identifique quando você esta sendo autopromocional demais",
        "Reconheca que seu produto não e para todos — e isso e OK",
      ],
    },
    empatia: {
      nome: "Empatia",
      emVendas: "Sinta a dor do cliente antes de oferecer solução. Escuta ativa > pitch.",
      emCopy: [
        "Descreva a situação do cliente com tanta precisao que ele pensa 'isso foi escrito pra mim'",
        "Use as EXATAS palavras que seu público usa (não jargão tecnico)",
        "Valide emocoes: 'E frustrante quando...', 'Eu entendo a sensação de...'",
        "Mostre que você ja esteve la: vulnerabilidade estrategica",
      ],
      mapaEmpatia: {
        oQuePensa: "Medos, aspiracoes, preocupacoes internas",
        oQueSente: "Frustração, esperanca, ansiedade, desejo",
        oQueVe: "Concorrentes, referências, tendencias do nicho",
        oQueOuve: "Conselhos de amigos, influenciadores, mercado",
        dores: "Obstaculos, medos, frustrações",
        ganhos: "Desejos, medidas de sucesso, resultados almejados",
      },
    },
    regulaçãoEmocional: {
      nome: "Regulação Emocional",
      emVendas: "Controle a jornada emocional do prospect: tension → relief → desire → action.",
      emCopy: [
        "Comece com TENSAO (problema agitado)",
        "Ofereca ALIVIO (voce entende, existe solução)",
        "Construa DESEJO (imagine o resultado)",
        "Direcione para ACAO (próximo passo claro)",
      ],
    },
    habilidadesSociais: {
      nome: "Habilidades Sociais",
      emVendas: "Construa relacionamento antes de vender. Confianca > tecnica.",
      emCopy: [
        "Use tom conversacional, nunca corporativo",
        "Faça perguntas que geram reflexao",
        "Crie dialogos internos: 'Você deve estar pensando: mas sera que funciona pra mim?'",
        "Antecipe objeções e responda antes que surjam",
      ],
    },
    motivaçãoIntrinseca: {
      nome: "Motivação Intrinseca",
      emVendas: "Conecte o produto ao PROPOSITO do cliente, não apenas ao resultado.",
      emCopy: [
        "Va alem do benefício superficial: não e 'mais vendas', e 'liberdade financeira pra sua familia'",
        "Conecte com identidade: 'Você é o tipo de pessoa que...'",
        "Ative motivação interna: autonomia, maestria, propósito (Daniel Pink)",
      ],
    },
  },
  psicologiaObjecoes: {
    descrição: "Toda objecao e um pedido disfarçado de mais informação ou seguranca.",
    objeções: {
      preço: {
        verdadeiro: "Nao é que é caro. E que ele não ve o VALOR ainda.",
        resposta: "Reformule como investimento. Compare com custo da inação. Mostre ROI específico.",
        neuro: "Use âncoragem (valor total primeiro), framing (custo por dia), aversao a perda",
      },
      timing: {
        verdadeiro: "Medo de se comprometer. Procrastinação e proteção contra risco.",
        resposta: "Mostre que o melhor momento ja passou, o segundo melhor e agora. Custo da espera.",
        neuro: "Future pacing (onde você estara em 6 meses se comecar HOJE vs se não comecar)",
      },
      confianca: {
        verdadeiro: "Nao tem provas suficientes de que funciona.",
        resposta: "Depoimentos específicos com NUMEROS. Garantia de risco zero. Case studies detalhados.",
        neuro: "Prova social massiva, autoridade por associação, efeito halo",
      },
      necessidade: {
        verdadeiro: "Nao sente a dor forte o suficiente para agir.",
        resposta: "Amplifique consequências de não resolver. Torne o problema URGENTE e REAL.",
        neuro: "Aversao a perda, contrast principle, consequências negativas vividas",
      },
      autoridade: {
        verdadeiro: "Precisa de permissao ou validação de alguém.",
        resposta: "Ofereca material para 'convencer' o outro. De argumentos prontos.",
        neuro: "Prova social com semelhantes, testimonials de casais/socios, garantia remove risco",
      },
    },
  },
};

export const TRAFEGO_PAGO = {
  metaAds: {
    estruturaCampanha: {
      topoFunil: {
        objetivo: "Reconhecimento / Alcance / Video Views",
        públicos: ["Interesses amplos", "Lookalike 5-10%", "Publico aberto com criativo forte"],
        criativos: ["Reels nativos", "UGC (conteúdo gerado por usuario)", "Before/After", "Hook forte em 1.5s"],
        orcamento: "60% do budget total na fase de teste",
        metricas: ["CPM < R$30", "CTR > 2%", "Hook rate > 30% (3s views/impressions)"],
      },
      meioFunil: {
        objetivo: "Trafego / Engajamento",
        públicos: ["Retargeting 7-14 dias", "Envolvimento com perfil", "Video viewers 50%+"],
        criativos: ["Carrossel educativo", "Depoimentos curtos", "Conteudo de autoridade"],
        orcamento: "25% do budget total",
        metricas: ["CPC < R$2", "CTR > 3%", "Tempo na pagina > 60s"],
      },
      fundoFunil: {
        objetivo: "Conversoes / Leads / Vendas",
        públicos: ["Retargeting 3-7 dias", "Visitantes pagina vendas", "Carrinho abandonado", "Lookalike 1% compradores"],
        criativos: ["Oferta direta", "Escassez real", "Depoimento + CTA", "Comparativo com/sem"],
        orcamento: "15% do budget total",
        metricas: ["CPA dentro do target", "ROAS > 3x", "CVR > 2%"],
      },
    },
    regrasOuro: [
      "So escale o que JA provou orgânico — trafego pago AMPLIFICA, não cria demanda",
      "Teste 3-5 criativos por conjunto de anuncios",
      "Nao mexa em campanha lucrativa por 72h",
      "Escale vertical (aumente budget 20% a cada 48h) antes de horizontal (novos conjuntos)",
      "Kill switch: pause se CPA > 2x do target por 48h",
      "Criativo e 80% do resultado. Segmentação e 20%",
      "Refresque criativos a cada 7-14 dias para evitar fadiga",
      "Primeiro dia: NUNCA julgue. Espere pelo menos 3 dias e 50 conversoes antes de decidir",
    ],
    hookFormulas: [
      "Pare de [erro comum] (e faça isso)",
      "Eu gastei R$[valor] para você não precisar",
      "[Numero] coisas que [autoridade] faz diferente",
      "Se você [situação], ASSISTA ISSO",
      "POV: você [resultado desejado]",
      "Ninguem fala sobre [segredo do nicho]",
    ],
  },
  googleAds: {
    estratégia: {
      pesquisa: {
        descrição: "Capture demanda existente. Pessoa ja esta buscando solução.",
        keywords: ["Palavras-chave de intencao de compra", "Long-tail especificas", "Negative keywords obrigatorias"],
        anuncio: ["Headline com keyword exata", "Beneficio único no subtitulo", "CTA claro com urgência"],
      },
      display: {
        descrição: "Gere awareness e retarget. Publico ainda não esta buscando.",
        públicos: ["In-market audiences", "Custom intent", "Retargeting de site"],
        criativos: ["Banners com proposta clara", "Responsive display ads", "Remarketing dinamico"],
      },
      youtube: {
        descrição: "Video ads para construcao de marca e consideração.",
        formatos: ["In-stream pulavel (5s hook obrigatorio)", "Bumper 6s (awareness)", "Discovery (thumbnail forte)"],
        script: ["Hook em 5s que impede o skip", "Problema em 10s", "Solução em 10s", "CTA forte em 5s"],
      },
    },
    regrasOuro: [
      "Keyword research e TUDO no Google. Intencao de busca > volume",
      "Quality Score alto = CPC mais barato. Invista em relevancia",
      "Negative keywords salvam budget. Atualize semanalmente",
      "Extensoes de anuncio aumentam CTR em ate 15%. Use todas",
      "Remarketing no Google e mais barato que no Meta. Use para BOFU",
    ],
  },
  tiktokAds: {
    estratégia: {
      principio: "Nao faça anuncios. Faça TikToks. Conteudo nativo > producao profissional.",
      formatos: ["Spark Ads (impulsione posts orgânicos)", "In-feed nativo", "TopView (awareness massivo)"],
      criativos: [
        "Primeiros 2 segundos: hook visual impossível de ignorar",
        "Formato vertical OBRIGATORIO (9:16)",
        "Musica trending aumenta alcance em 300%",
        "UGC (conteúdo gerado por usuario) converte 2x mais que producao profissional",
        "Mostre o produto em uso, nunca em estudio",
      ],
      públicos: [
        "Interesse + comportamento (mais eficaz no TikTok)",
        "Lookalike de compradores",
        "Custom audience de engajamento",
        "Publico aberto (algoritmo TikTok e forte em otimização)",
      ],
    },
    regrasOuro: [
      "Criativo nativo > producao profissional. SEMPRE",
      "Troque criativos a cada 5-7 dias (fadiga mais rapida que Meta)",
      "Hook em 1 segundo — TikTok scroll e mais rapido",
      "Teste com Spark Ads antes de criar ads dedicados",
      "Orçamento minimo: R$50/dia por conjunto para sair da fase de aprendizado",
    ],
  },
};

export const FUNIS_FRAMEWORKS = {
  valueLadder: {
    nome: "Russell Brunson — Escada de Valor",
    descrição: "Cada degrau oferece mais valor e cobra mais. O cliente sobe naturalmente.",
    degraus: [
      { nivel: "Isca", preço: "Gratis", exemplo: "E-book, checklist, aula gratis, template", propósito: "Capturar lead e iniciar relacionamento" },
      { nivel: "Oferta de Entrada", preço: "R$7-97", exemplo: "Mini-curso, workshop gravado, ferramenta simples", propósito: "Transformar lead em cliente (primeiro pagamento)" },
      { nivel: "Produto Principal", preço: "R$197-997", exemplo: "Curso completo, programa, servico", propósito: "Entregar transformação principal" },
      { nivel: "Premium", preço: "R$997-4997", exemplo: "Mentoria em grupo, mastermind, consultoria", propósito: "Acesso direto e personalizado" },
      { nivel: "High Ticket", preço: "R$5000+", exemplo: "Mentoria individual, done-for-you, parceria", propósito: "Resultado garantido, exclusividade total" },
    ],
  },
  productLaunch: {
    nome: "Jeff Walker — Product Launch Formula",
    descrição: "Pre-lancamento cria antecipação, desejo e urgência antes de abrir o carrinho.",
    fases: [
      {
        fase: "Pre-Pre-Lancamento",
        duração: "7-14 dias antes",
        acoes: ["Teaser nas redes", "Pesquisa com audiencia", "Conte que algo grande vem ai", "Crie lista de espera"],
      },
      {
        fase: "Pre-Lancamento (CPL - Conteudo de Pre-Lancamento)",
        duração: "7-10 dias",
        acoes: [
          "CPL 1: A oportunidade (mostre que existe uma forma melhor)",
          "CPL 2: A transformação (mostre que E possivel, com provas)",
          "CPL 3: A experiência (de um gostinho do resultado)",
        ],
      },
      {
        fase: "Lancamento (Carrinho Aberto)",
        duração: "5-7 dias",
        acoes: [
          "Dia 1: Abertura com energia maxima + bonus early bird",
          "Dia 2-4: Depoimentos + quebra de objeções + lives",
          "Dia 5-6: Escassez real (vagas limitadas, bonus expirando)",
          "Ultimo dia: Fechamento com urgência maxima + countdown",
        ],
      },
      {
        fase: "Pos-Lancamento",
        duração: "Apos carrinho fechar",
        acoes: [
          "Onboarding dos novos clientes",
          "Coleta de depoimentos",
          "Downsell para quem não comprou",
          "Prepare o próximo lancamento",
        ],
      },
    ],
  },
  customerValueJourney: {
    nome: "Ryan Deiss — Customer Value Journey",
    descrição: "8 etapas que transformam estranhos em promotores da marca.",
    etapas: [
      { etapa: 1, nome: "Conscientização", ação: "Prospect descobre que você existe", conteúdo: "Ads, reels virais, SEO, collabs" },
      { etapa: 2, nome: "Engajamento", ação: "Prospect consome seu conteúdo", conteúdo: "Posts educativos, stories, lives" },
      { etapa: 3, nome: "Inscricao", ação: "Prospect vira lead", conteúdo: "Lead magnet, newsletter, lista VIP" },
      { etapa: 4, nome: "Conversão", ação: "Lead vira cliente", conteúdo: "Oferta de entrada, tripwire, trial" },
      { etapa: 5, nome: "Excitação", ação: "Cliente tem primeira vitoria rapida", conteúdo: "Onboarding excelente, quick wins" },
      { etapa: 6, nome: "Ascensao", ação: "Cliente compra mais", conteúdo: "Upsell, cross-sell, premium" },
      { etapa: 7, nome: "Advocacia", ação: "Cliente defende sua marca", conteúdo: "Programa de fidelidade, comunidade" },
      { etapa: 8, nome: "Promocao", ação: "Cliente traz novos clientes", conteúdo: "Programa de indicação, afiliados" },
    ],
  },
  tiposFunil: [
    {
      nome: "Funil Tripwire",
      descrição: "Oferta de baixo custo (R$7-47) para transformar lead em cliente. O lucro vem no backend.",
      estrutura: "Ad → Lead Magnet → Thank You Page com Tripwire → Upsell → Sequencia Email",
    },
    {
      nome: "Funil Webinar",
      descrição: "Webinar educativo que vende no final. Ideal para ticket medio-alto.",
      estrutura: "Ad → Pagina Registro → Webinar (ao vivo ou gravado) → Oferta → Follow-up",
    },
    {
      nome: "Funil Desafio",
      descrição: "Desafio de 5-7 dias que engaja e vende no final. Alto engajamento.",
      estrutura: "Ad → Pagina Inscricao → 5-7 dias de conteúdo progressivo → Oferta no último dia",
    },
    {
      nome: "Funil Quiz",
      descrição: "Quiz interativo que segmenta e personaliza a oferta. Alto CVR.",
      estrutura: "Ad → Quiz (5-7 perguntas) → Resultado personalizado → Oferta segmentada",
    },
    {
      nome: "Funil VSL",
      descrição: "Video de vendas longo que educa e vende. Ideal para cold traffic.",
      estrutura: "Ad → Pagina com VSL (15-45 min) → Botao de compra aparece apos X min → Checkout",
    },
    {
      nome: "Funil Instagram Organico",
      descrição: "Sem ads. Conteudo estrategico que direciona para WhatsApp/DM.",
      estrutura: "Reel Viral → Perfil otimizado → Story com CTA → DM/WhatsApp → Venda por mensagem",
    },
  ],
};

export const BRANDING = {
  goldenCircle: {
    nome: "Simon Sinek — Golden Circle",
    descrição: "Pessoas não compram O QUE você faz. Compram POR QUE você faz.",
    circulos: {
      porQue: {
        descrição: "Seu propósito, crença, causa. Por que sua empresa existe ALEM de lucro.",
        exemplo: "Acreditamos que todo empreendedor merece ter acesso a estratégias de marketing que antes eram exclusivas de grandes empresas.",
      },
      como: {
        descrição: "Seu processo único, seu diferencial, sua abordagem.",
        exemplo: "Usamos inteligencia artificial treinada com dados reais de performance para gerar estratégias personalizadas.",
      },
      oQue: {
        descrição: "Seu produto ou servico. O que você efetivamente oferece.",
        exemplo: "Uma plataforma de estratégia de conteúdo para Instagram.",
      },
    },
    instrução: "Sempre comunique de DENTRO para FORA: Por Que → Como → O Que. A maioria faz o contrario.",
  },
  arquetipos: {
    nome: "12 Arquetipos de Jung aplicados a marcas",
    tipos: [
      { nome: "Heroi", motivação: "Maestria", mensagem: "Onde ha vontade, ha um caminho", marcas: "Nike, FedEx" },
      { nome: "Fora-da-Lei", motivação: "Libertação", mensagem: "Regras existem para serem quebradas", marcas: "Harley-Davidson, Diesel" },
      { nome: "Mago", motivação: "Poder", mensagem: "Faco acontecer", marcas: "Apple, Disney" },
      { nome: "Inocente", motivação: "Seguranca", mensagem: "A vida pode ser simples e boa", marcas: "Coca-Cola, Dove" },
      { nome: "Explorador", motivação: "Liberdade", mensagem: "Nao me limite", marcas: "Jeep, Patagonia" },
      { nome: "Sabio", motivação: "Conhecimento", mensagem: "A verdade libertara voce", marcas: "Google, TED" },
      { nome: "Cara Comum", motivação: "Pertencimento", mensagem: "Somos todos iguais", marcas: "IKEA, Gap" },
      { nome: "Bobo da Corte", motivação: "Diversão", mensagem: "Se não posso dancar, não e minha revolucao", marcas: "M&Ms, Old Spice" },
      { nome: "Amante", motivação: "Intimidade", mensagem: "So tenho olhos para voce", marcas: "Victoria Secret, Chanel" },
      { nome: "Cuidador", motivação: "Servico", mensagem: "Ame seu próximo como a si mesmo", marcas: "Johnson & Johnson, UNICEF" },
      { nome: "Criador", motivação: "Inovação", mensagem: "Se pode ser imaginado, pode ser criado", marcas: "Lego, Adobe" },
      { nome: "Governante", motivação: "Controle", mensagem: "Poder não e tudo, é a unica coisa", marcas: "Mercedes-Benz, Rolex" },
    ],
  },
  posicionamento: {
    nome: "Al Ries & Jack Trout — Posicionamento",
    principios: [
      "E melhor ser o PRIMEIRO na mente do que o melhor no mercado",
      "Se não pode ser primeiro na categoria, crie uma nova categoria",
      "Posicionamento é o que você faz na MENTE do prospect, não no produto",
      "Simplicidade extrema: uma palavra ou conceito que você POSSUI na mente do mercado",
      "Ataque o ponto fraco do lider, não o ponto forte",
      "Consistencia ao longo do tempo e mais poderosa que genialidade momentanea",
    ],
  },
  vozDaMarca: {
    dimensoes: {
      personalidade: "Se sua marca fosse uma pessoa, como ela falaria?",
      tom: "Formal ou casual? Serio ou divertido? Direto ou sutil?",
      linguagem: "Vocabulario específico, expressoes recorrentes, palavras proibidas",
      ritmo: "Frases curtas e impactantes? Ou narrativas longas e envolventes?",
      valores: "O que sua marca DEFENDE publicamente? Contra o que se posiciona?",
    },
  },
};

export function selecionarConhecimentoRelevante(
  objetivo: string,
  nicho: string,
  tipo: string
): string {
  const partes: string[] = [];

  partes.push(`NEUROMARKETING - Principios Ativos:
- ${NEUROMARKETING.principios.sistemaLimbico.aplicação[0]}
- ${NEUROMARKETING.principios.dopamina.aplicação[0]}
- ${NEUROMARKETING.principios.aversaoPerda.aplicação[0]}
- ${NEUROMARKETING.principios.âncoragem.aplicação[0]}
- ${NEUROMARKETING.principios.priming.aplicação[0]}
- ${NEUROMARKETING.principios.neuroniosEspelho.aplicação[0]}
- Vieses: ${NEUROMARKETING.viesesCognitivos.facilidadeCognitiva}
- Vieses: ${NEUROMARKETING.viesesCognitivos.recenciaPrimazia}`);

  partes.push(`STORYBRAND (Donald Miller):
- Cliente = Heroi, Você = Guia
- Problema tem 3 niveis: externo (pratico), interno (emocional), filosofico (injusto)
- Guia mostra EMPATIA primeiro, AUTORIDADE depois
- Plano em 3-4 passos simples
- Mostre o que acontece se NAO agir (aversao a perda)
- Pinte o sucesso sensorial: status + emocional + pratico`);

  if (objetivo.toLowerCase().includes("vend") || objetivo.toLowerCase().includes("conversão") || objetivo.toLowerCase().includes("faturamento")) {
    partes.push(`COPY DE ALTA CONVERSAO:
- Schwartz: Identifique nivel de consciência do prospect (1-5) e ajuste abordagem
- Halbert: Headline e 80% do sucesso. Beneficios vendem, features justificam
- Sugarman: Toboga escorregadia — cada frase faz ler a próxima
- PASTOR: Problema → Amplificação → Solução+Historia → Transformação → Oferta → Resposta
- Cialdini: Reciprocidade, Compromisso, Prova Social, Autoridade, Afinidade, Escassez, Unidade

INTELIGENCIA EMOCIONAL EM VENDAS:
- Empatia: descreva a dor com tanta precisao que o prospect pensa 'foi escrito pra mim'
- Regulação emocional do copy: TENSAO → ALIVIO → DESEJO → ACAO
- Psicologia de objeções: toda objecao e pedido de mais informação/seguranca
- Preco: reformule como investimento, compare com custo da inação
- Timing: mostre custo da espera com future pacing`);
  }

  if (tipo.toLowerCase().includes("funil") || tipo.toLowerCase().includes("funnel")) {
    partes.push(`FUNIS DE VENDAS:
- Escada de Valor (Brunson): Gratis → Entrada (R$7-97) → Principal (R$197-997) → Premium → High Ticket
- Product Launch Formula (Walker): Pre-pre-lancamento → CPL1/2/3 → Carrinho aberto 5-7 dias → Pos
- Customer Value Journey (Deiss): Conscientização → Engajamento → Inscricao → Conversão → Excitação → Ascensao → Advocacia → Promocao
- TOFU: conteúdo viral, pattern interrupt, curiosidade pura
- MOFU: educação, autoridade, nutricao, prova social
- BOFU: oferta direta, escassez, depoimentos, garantia`);
  }

  if (tipo.toLowerCase().includes("trafego") || tipo.toLowerCase().includes("traffic") || tipo.toLowerCase().includes("ads") || tipo.toLowerCase().includes("campanha")) {
    partes.push(`TRAFEGO PAGO:
- Regra de ouro: so escale o que JA provou orgânico
- Criativo e 80% do resultado. Segmentação e 20%
- Meta Ads: TOFU (60% budget) → MOFU (25%) → BOFU (15%)
- Hook em 1.5s obrigatorio. Hook rate > 30%
- Teste 3-5 criativos por conjunto. Espere 72h antes de decidir
- Escale vertical (budget +20% a cada 48h) antes de horizontal
- TikTok: conteúdo nativo > producao profissional. Troque criativos a cada 5-7 dias
- Google: intencao de busca > volume de busca. Quality Score = CPC menor`);
  }

  partes.push(`BRANDING:
- Golden Circle (Sinek): Comunique POR QUE → COMO → O QUE (de dentro pra fora)
- Posicionamento (Ries & Trout): seja PRIMEIRO na mente ou crie nova categoria
- Aristoteles: Ethos (credibilidade) → Pathos (emocao) → Logos (lógica)
- Monroe: Atenção → Necessidade → Satisfação → Visualização → Acao`);

  return partes.join("\n\n");
}
