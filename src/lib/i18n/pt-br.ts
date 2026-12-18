import type { Dictionary } from './types';

export const ptBrDictionary: Dictionary = {
  locale: 'pt-br',
  htmlLang: 'pt-BR',
  ogLocale: 'pt_BR',
  brand: {
    name: 'Grimm',
    tagline: 'Contos sombrios, código luminoso.',
    footerSignature: 'GRIMM — CONTOS SOMBRIOS, CÓDIGO LUMINOSO',
    skipToContent: 'Pular para o conteúdo principal',
  },
  nav: {
    home: 'Início',
    services: 'Serviços',
    work: 'Trabalhos',
    blog: 'Blog',
    contact: 'Contato',
    cta: 'Falar com a Grimm',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    mobileHeader: 'SUMÁRIO // GRIMM',
    mobileAriaLabel: 'Navegação mobile',
    mainAriaLabel: 'Navegação principal',
    languageSwitcherLabel: 'Selecionar idioma',
    mobileChapters: {
      home: 'Prólogo. Início',
      services: 'I. Serviços',
      work: 'IV. Trabalhos',
      blog: 'V. Diário técnico',
      contact: 'Epílogo. Contato',
    },
  },
  meta: {
    home: {
      title: 'Grimm — Contos sombrios, código luminoso',
      description:
        'Grimm é um estúdio independente de engenharia de software em Porto Alegre, Brasil. Desenvolvemos plataformas web, e-commerce headless, Shopify, Adobe Experience Manager (AEM) e aplicações React/TypeScript.',
    },
    services: {
      title: 'Serviços — Grimm',
      description:
        'Serviços da Grimm: desenvolvimento web em React e TypeScript, e-commerce headless com Shopify, Adobe Experience Manager (AEM) e auditoria de performance e acessibilidade.',
    },
    work: {
      title: 'Trabalhos — Grimm',
      description:
        'Trabalhos selecionados da Grimm: plataforma global AEM, storefront commerce headless e CDN estática de fontes. Problema, arquitetura e stack sem métricas infladas.',
    },
    blog: {
      title: 'Blog — Grimm',
      description:
        'Notas técnicas e ensaios de engenharia da Grimm sobre performance na borda, tipografia estática, commerce headless e arquitetura web.',
    },
    contact: {
      title: 'Contato — Grimm',
      description:
        'Fale com a Grimm em Porto Alegre, Brasil. Projetos web, e-commerce headless, Shopify, Adobe Experience Manager e performance.',
    },
  },
  home: {
    prologueEyebrow: 'PRÓLOGO // GRIMMDEV.COM',
    headlineStart: 'Contos sombrios, código ',
    headlineEmphasis: 'luminoso',
    headlineEnd: '.',
    subcopy:
      'Construímos produtos digitais, e-commerce headless e plataformas web sob medida. Atmosfera de livro antigo, precisão de engenharia em produção.',
    primaryCta: 'Começar um projeto',
    secondaryCta: 'Ver os capítulos',
    terminal: {
      title: '~/grimm — zsh',
      command: 'grimm build --producao',
      output: 'aem · shopify · react-ts compilados',
      prompt: 'aguardando próximo capítulo',
    },
    heroPlate: {
      caption: 'FIG. 01 — A TORRE NA FLORESTA',
      badge: 'PRANCHA I',
      alt: 'Gravura em madeira de um caminho por floresta sombria levando a uma torre de pedra com uma janela iluminada por luz âmbar',
    },
    chapterServices: {
      eyebrow: 'CAPÍTULO I — SERVIÇOS',
      titleStart: 'O que ',
      titleEmphasis: 'construímos',
      titleEnd: ' na escuridão.',
      subtitle: 'Especialidades técnicas organizadas como o índice de uma edição definitiva.',
      viewAllCta: 'Explorar todos os serviços',
    },
    chapterCraft: {
      plateCaption: 'FIG. 02 — A CHAVE E A VELA',
      plateBadge: 'PRANCHA II',
      plateAlt: 'Gravura de uma chave de ferro antiga e uma vela acesa sobre um manuscrito aberto',
      aboutLabel: 'SOBRE A GRIMM · PORTO ALEGRE, BR',
      aboutBody:
        'Somos um estúdio independente de software sediado em Porto Alegre, Brasil. Unimos engenharia e direção editorial para construir produtos web, e-commerce headless, plataformas AEM, lojas Shopify e aplicações em React e TypeScript com foco em performance.',
      eyebrow: 'CAPÍTULO II — OFÍCIO & STACK',
      titleStart: 'Não tenha medo do escuro. Tenha medo de site ',
      titleEmphasis: 'lento',
      titleEnd: '.',
      introDropCap:
        'Nosso ofício nasce do contraste entre o cuidado editorial de uma página composta à mão e a disciplina de sistemas modernos. Cada interface é enxuta, legível e construída com ferramentas que dominamos em profundidade.',
      stackCards: [
        {
          number: '01 // FRONTEND',
          title: 'React & TypeScript',
          description: 'Interfaces tipadas, design systems vivos e componentes previsíveis.',
        },
        {
          number: '02 // COMMERCE',
          title: 'Shopify & AEM',
          description: 'Arquiteturas enterprise e lojas headless preparadas para escala.',
        },
        {
          number: '03 // BACKEND',
          title: 'Node.js & APIs',
          description: 'Integrações desacopladas, microsserviços e camadas de borda confiáveis.',
        },
        {
          number: '04 // QUALIDADE',
          title: 'Performance & Acessibilidade',
          description: 'Core Web Vitals rigorosos, semântica limpa e contraste WCAG AA.',
        },
      ],
    },
    chapterMethod: {
      eyebrow: 'CAPÍTULO III — MÉTODO',
      titleStart: 'Quatro atos até a ',
      titleEmphasis: 'produção',
      titleEnd: '.',
      acts: [
        {
          act: 'ATO I',
          title: 'Escuta & Corte',
          description: 'Entendemos o problema real, cortamos excessos e definimos o escopo exato.',
        },
        {
          act: 'ATO II',
          title: 'Arquitetura',
          description:
            'Desenhamos tokens, fluxos e estrutura técnica antes da primeira linha de código.',
        },
        {
          act: 'ATO III',
          title: 'Forja & Código',
          description:
            'Implementação contínua com revisão de acessibilidade, contraste e performance.',
        },
        {
          act: 'ATO IV',
          title: 'Entrega',
          description: 'Deploy limpo, documentação clara e autonomia total para o seu time.',
        },
      ],
    },
    chapterWork: {
      eyebrow: 'CAPÍTULO IV — TRABALHOS',
      titleStart: 'Obras entregues em ',
      titleEmphasis: 'produção',
      titleEnd: '.',
      subtitle: 'Recortes de arquitetura e engenharia sem vitrine de vaidade.',
      viewAllCta: 'Ver detalhes dos trabalhos',
    },
    epilogue: {
      eyebrow: 'EPÍLOGO — CONTATO',
      sealCaption: 'SELO DE AUTORIA',
      titleStart: 'Pronto para escrever o próximo ',
      titleEmphasis: 'capítulo',
      titleEnd: '?',
      body: 'Compartilhe o contexto do seu produto, loja ou plataforma. Conversamos direto com quem vai arquitetar e construir a solução.',
    },
  },
  services: [
    {
      id: 'web',
      roman: 'I.',
      eyebrow: 'SERVIÇO I // PRODUTO',
      titlePrefix: 'Desenvolvimento Web & ',
      titleEmphasis: 'Produtos',
      titlePlain: 'Desenvolvimento Web & Produtos',
      shortDesc:
        'Aplicações React e TypeScript de alta legibilidade, arquitetura modular e código sustentável.',
      fullDesc:
        'Construímos aplicações web sob medida com código limpo, tipagem estrita e sistemas de design que evoluem sem dívida técnica.',
      tag: 'REACT · TS',
      badge: 'REACT · TYPESCRIPT',
      subItems: [
        {
          title: 'Arquitetura Frontend',
          description: 'Componentização modular, roteamento previsível e estado controlado.',
        },
        {
          title: 'Design Systems Vivos',
          description: 'Tokens unificados, documentação prática e paridade entre design e código.',
        },
      ],
    },
    {
      id: 'headless',
      roman: 'II.',
      eyebrow: 'SERVIÇO II // COMMERCE',
      titlePrefix: 'E-commerce & ',
      titleEmphasis: 'Headless',
      titlePlain: 'E-commerce & Headless',
      shortDesc:
        'Lojas Shopify e storefronts desacopladas com foco em velocidade, catálogo complexo e conversão.',
      fullDesc:
        'Projetamos lojas Shopify e storefronts desacopladas onde identidade editorial e velocidade de checkout caminham juntas.',
      tag: 'SHOPIFY',
      badge: 'SHOPIFY · STOREFRONT API',
      subItems: [
        {
          title: 'Storefronts Sob Medida',
          description: 'Interfaces rápidas sem limitações visuais de temas genéricos.',
        },
        {
          title: 'Integrações & Catálogo',
          description: 'Conexão com ERPs, busca facetada e regras comerciais complexas.',
        },
      ],
    },
    {
      id: 'aem',
      roman: 'III.',
      eyebrow: 'SERVIÇO III // ENTERPRISE',
      titlePrefix: 'Adobe Experience ',
      titleEmphasis: 'Manager',
      titlePlain: 'Adobe Experience Manager',
      shortDesc:
        'Componentes reutilizáveis, Edge Delivery Services e governança editorial para grandes portais.',
      fullDesc:
        'Implementação, evolução e governança de plataformas AEM para times editoriais de marcas globais de consumo que operam múltiplos mercados e idiomas.',
      tag: 'AEM CLOUD',
      badge: 'AEM CLOUD · EDGE DELIVERY',
      subItems: [
        {
          title: 'Biblioteca de Blocos',
          description: 'Componentes reutilizáveis, acessíveis e fáceis de publicar por editores.',
        },
        {
          title: 'Edge Delivery Services',
          description: 'Páginas estáticas na borda com entrega instantânea e baixa latência.',
        },
      ],
    },
    {
      id: 'performance',
      roman: 'IV.',
      eyebrow: 'SERVIÇO IV // QUALIDADE',
      titlePrefix: 'Performance & ',
      titleEmphasis: 'Acessibilidade',
      titlePlain: 'Performance & Acessibilidade',
      shortDesc:
        'Auditoria técnica, Core Web Vitals e conformidade WCAG AA sem sacrificar a identidade visual.',
      fullDesc:
        'Diagnóstico profundo e refatoração para eliminar gargalos de renderização, melhorar contraste e garantir navegação por teclado.',
      tag: 'WCAG · SPEED',
      badge: 'CORE WEB VITALS · WCAG AA',
      subItems: [
        {
          title: 'Auditoria de Velocidade',
          description: 'Otimização de fontes, imagens, bundle JS e métricas reais de campo.',
        },
        {
          title: 'Conformidade WCAG AA',
          description: 'Semântica HTML, leitores de tela, foco visível e contraste verificado.',
        },
      ],
    },
  ],
  servicesPage: {
    eyebrow: 'CAPÍTULO I — SERVIÇOS',
    titleStart: 'Engenharia para quem não aceita o ',
    titleEmphasis: 'comum',
    titleEnd: '.',
    intro:
      'Atuamos da concepção técnica ao deploy em produção. Cada serviço abaixo é um capítulo completo, com arquitetura clara e entrega direta.',
    plate: {
      caption: 'FIG. 06 — A MESA DO ARQUITETO',
      badge: 'PRANCHA VI',
      alt: 'Gravura em madeira de uma mesa de desenho com compasso de latão, régua arquitetônica, manuscrito encadernado e lanterna de ferro acesa em âmbar',
      noteEyebrow: 'NOTA DE OFÍCIO // ESCOPO LIMPO',
      noteBody:
        'Não entregamos apresentações vazias nem protótipos descartáveis. Cada decisão de arquitetura nasce pensando em manutenção real, acessibilidade verificada e operação estável sob carga.',
    },
    closingEyebrow: 'PRÓXIMO PASSO',
    closingTitle: 'Vamos estruturar o seu projeto?',
    closingCta: 'Começar um projeto',
  },
  workCases: [
    {
      id: 'aem-platform',
      category: 'aem',
      fig: 'FIG. 03',
      plateCaption: 'PRANCHA III — PLATAFORMA GLOBAL',
      eyebrow: 'AEM · EDGE DELIVERY · GOVERNANÇA',
      shortEyebrow: 'AEM · EDGE DELIVERY',
      title: 'Plataforma Global AEM',
      summary:
        'Arquitetura multi-região, biblioteca de componentes editoriais e publicação contínua em escala internacional.',
      architecture:
        'Unificamos dezenas de propriedades regionais de marcas globais de consumo sob uma biblioteca única de blocos editoriais em Adobe Experience Manager com Edge Delivery Services e publicação automatizada na borda.',
      problem: 'Código duplicado entre mercados e publicação lenta para times locais.',
      stack: 'AEM Cloud Service, Edge Delivery, TypeScript e Web Components.',
      image: '/images/plates/plate-aem-armillary.webp',
      imageAlt: 'Gravura de esfera armilar e arcos góticos representando arquitetura web global',
    },
    {
      id: 'headless-commerce',
      category: 'headless',
      fig: 'FIG. 04',
      plateCaption: 'PRANCHA IV — COMMERCE HEADLESS',
      eyebrow: 'SHOPIFY · REACT · HEADLESS',
      shortEyebrow: 'SHOPIFY · HEADLESS',
      title: 'Storefront Commerce Headless',
      summary:
        'Loja desacoplada com catálogo complexo, busca instantânea em React e checkout de alta disponibilidade.',
      architecture:
        'Arquitetura desacoplada sobre Shopify Storefront GraphQL API com interface em React e TypeScript, camadas de cache seletivo por coleção e integração assíncrona com catálogo e ERP.',
      problem: 'Tema monolítico rígido incapaz de sustentar busca facetada e variantes complexas.',
      stack: 'Shopify Plus, Storefront GraphQL, React, TypeScript e Node.js.',
      image: '/images/plates/plate-commerce-scale.webp',
      imageAlt:
        'Gravura de balança de mercador e engrenagens de precisão representando comércio headless',
    },
    {
      id: 'static-font-cdn',
      category: 'performance',
      fig: 'FIG. 05',
      plateCaption: 'PRANCHA V — CDN DE FONTES',
      eyebrow: 'EDGE · PERFORMANCE · TIPOGRAFIA',
      shortEyebrow: 'EDGE · PERFORMANCE',
      title: 'CDN Estática de Fontes',
      summary:
        'Distribuição global de ativos tipográficos com cache imutável, compressão WOFF2 e latência mínima.',
      architecture:
        'Infraestrutura dedicada na borda para servir famílias tipográficas proprietárias com versionamento imutável por hash, subsetting WOFF2 por unicode-range e fallback métrico sem bloqueio de renderização.',
      problem: 'Salto de layout (CLS) e atraso de pintura por fontes pesadas servidas da origem.',
      stack: 'Edge CDN, WOFF2, Cache-Control imutável e HTTP/3.',
      image: '/images/plates/plate-fonts-compass.webp',
      imageAlt:
        'Gravura de tipos móveis de impressão e rosa dos ventos representando distribuição global de fontes',
    },
  ],
  workPage: {
    eyebrow: 'CAPÍTULO IV — TRABALHOS',
    titleStart: 'Obras entregues em ',
    titleEmphasis: 'produção',
    titleEnd: '.',
    intro:
      'Cada trabalho é contado pelo problema técnico, pela arquitetura escolhida e pela stack em operação. Sem nomes de clientes nem métricas infladas.',
    filterAriaLabel: 'Filtrar trabalhos por especialidade',
    filters: {
      all: 'Todos',
      aem: 'AEM',
      headless: 'Headless',
      performance: 'Performance',
    },
    labels: {
      problem: 'PROBLEMA',
      architecture: 'ARQUITETURA',
      stack: 'STACK',
    },
    emptyState: 'Nenhum trabalho encontrado para este filtro.',
    closingEyebrow: 'PRÓXIMO CAPÍTULO',
    closingTitle: 'Tem um desafio técnico semelhante?',
    closingCta: 'Discutir um projeto',
  },
  blogPage: {
    eyebrow: 'CAPÍTULO V — DIÁRIO TÉCNICO',
    titleStart: 'Notas de engenharia à luz de ',
    titleEmphasis: 'vela',
    titleEnd: '.',
    intro:
      'Textos técnicos sobre arquitetura web, performance na borda, tipografia estática e sistemas de commerce em produção.',
    readArticle: 'Ler capítulo',
    readingTimeSuffix: 'min de leitura',
    draftBadge: 'RASCUNHO DE EXEMPLO',
    draftBannerTitle: 'Post de exemplo para substituição',
    tocTitle: 'NESTE CAPÍTULO',
    backToBlog: 'Voltar para o blog',
    previousPost: 'Capítulo anterior',
    nextPost: 'Próximo capítulo',
    emptyState: 'Ainda não há artigos publicados neste idioma.',
    publishedOn: 'Publicado em',
    tagsLabel: 'Tópicos',
    closingEyebrow: 'PRÓXIMO PASSO',
    closingTitle: 'Quer aprofundar um desses temas no seu projeto?',
    closingCta: 'Falar com a Grimm',
  },
  contactPage: {
    eyebrow: 'EPÍLOGO — CONTATO',
    locationLabel: 'PORTO ALEGRE · BRASIL',
    titleStart: 'Conte sua ',
    titleEmphasis: 'história',
    titleEnd: '.',
    intro:
      'Trabalhamos em parceria direta com times de produto e tecnologia. Envie o contexto do projeto e conversamos sem intermediários.',
    directChannelsLabel: 'CANAIS DIRETOS',
    terminal: {
      command: 'grimm init --contato',
      status: 'canal aberto',
    },
  },
  contactForm: {
    nameLabel: 'Seu nome',
    namePlaceholder: 'Como devemos chamar você',
    emailLabel: 'E-mail',
    emailPlaceholder: 'voce@empresa.com.br',
    chapterLabel: 'Capítulo de interesse',
    chapters: {
      web: 'Desenvolvimento Web & Produtos (React / TS)',
      headless: 'E-commerce & Commerce Headless (Shopify)',
      aem: 'Adobe Experience Manager (AEM)',
      performance: 'Performance & Acessibilidade',
    },
    projectLabel: 'Sobre o projeto',
    projectPlaceholder: 'Contexto, stack atual e o que precisa sair do papel',
    projectPlaceholderCompact: 'Stack atual, escopo ou desafio principal',
    honeypotLabel: 'Deixe este campo em branco',
    submitLabel: 'Contar sua história',
    submittingLabel: 'Enviando...',
    successMessage: 'Mensagem enviada. Recebemos o contexto do seu projeto.',
    errorGeneric:
      'Não foi possível enviar o formulário agora. Você pode escrever diretamente para contato@grimmdev.com.',
    validation: {
      nameRequired: 'Informe seu nome (mínimo de 2 caracteres).',
      emailInvalid: 'Informe um endereço de e-mail válido.',
      projectMin: 'Descreva brevemente o projeto (mínimo de 10 caracteres).',
    },
  },
  footer: {
    navigationTitle: 'CAPÍTULOS',
    contactTitle: 'CONTATO',
    domainsNote: 'grimmdev.com · grimmdev.com.br',
    location: 'Porto Alegre, Brasil',
  },
};
