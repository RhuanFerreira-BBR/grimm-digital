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
    howWeWork: 'Como trabalhamos',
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
      howWeWork: 'V. Como trabalhamos',
      work: 'IV. Trabalhos',
      blog: 'Diário. Blog',
      contact: 'Epílogo. Contato',
    },
  },
  meta: {
    home: {
      title: 'Grimm — Estúdio de AEM, Commerce Headless e Engenharia Web',
      description:
        'Estúdio independente de software em Porto Alegre. Desenvolvimento AEM, Shopify headless, aplicações React/Next.js e otimização de performance e WCAG AA.',
    },
    services: {
      title: 'Serviços — AEM, Shopify Headless e Engenharia Web | Grimm',
      description:
        'Consultoria AEM e Edge Delivery, desenvolvimento Shopify headless, criação de sites em React e Next.js e auditoria Core Web Vitals e acessibilidade WCAG.',
    },
    howWeWork: {
      title: 'Como Trabalhamos — Estúdio Remoto em Porto Alegre | Grimm',
      description:
        'Estúdio remoto em Porto Alegre (UTC-3) com trabalho direto com engenheiros. Projetos fechados, capacidade dedicada ou auditorias em português e inglês.',
    },
    work: {
      title: 'Estudos de Caso — AEM, Commerce Headless & Web | Grimm',
      description:
        'Trabalhos da Grimm: plataforma global AEM, storefront commerce headless, CDN estática de fontes e portal jurídico trilíngue. Problema, arquitetura e stack real.',
    },
    blog: {
      title: 'Diário Técnico & Blog de Engenharia Web | Grimm',
      description:
        'Notas técnicas e ensaios de engenharia da Grimm sobre performance na borda, tipografia estática, commerce headless e arquitetura web.',
    },
    contact: {
      title: 'Contato — Inicie seu Projeto de Engenharia Web | Grimm',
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
      alt: 'Gravura em madeira de caminho na floresta levando a uma torre de pedra com janela iluminada em âmbar do estúdio Grimm',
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
      plateAlt:
        'Gravura em madeira de chave de ferro e vela acesa ao lado de manuscrito aberto simbolizando engenharia web editorial',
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
      detail: {
        metaTitle: 'Desenvolvimento Web React e Next.js — Porto Alegre | Grimm',
        metaDescription:
          'Criação de sites em Porto Alegre, site institucional bilíngue, aplicações React, Next.js e TypeScript e design systems vivos para times no Brasil e fora.',
        serviceType: 'Desenvolvimento Web e Engenharia Frontend',
        chapterLabel: 'CAPÍTULO I · SERVIÇO I // DESENVOLVIMENTO WEB',
        definition:
          'A engenharia web moderna com React, TypeScript e Next.js separa componentes de interface, contratos de dados tipados e estratégia de renderização—seja exportação estática ou servidor—para que aplicações web e sites institucionais bilíngues continuem previsíveis de evoluir à medida que o produto cresce.',
        linkLabel: 'Conhecer desenvolvimento web React e Next.js',
        heroCtaLabel: 'Conversar sobre desenvolvimento React e Next.js',
        whatItIs: [
          'Projetamos e desenvolvemos aplicações web, sites institucionais bilíngues e interfaces de produto em React, Next.js e TypeScript estrito a partir de Porto Alegre para empresas no Brasil e no exterior. Em vez de empilhar templates inchados, estruturamos cada repositório com fronteiras claras, contratos de dados tipados e renderização previsível.',
          'Quando direção visual e rigor técnico precisam andar juntos, unimos arquitetura frontend a um design system orientado por tokens—garantindo tipografia consistente, contraste verificado e ergonomia de teclado em cada tela futura.',
        ],
        whoItIsFor: [
          'Times de produto lançando uma nova aplicação web ou modernizando um frontend legado.',
          'Empresas em Porto Alegre, no Brasil ou no exterior que precisam de site institucional bilíngue com acabamento editorial e velocidade.',
          'Equipes de engenharia travadas por componentes duplicados que precisam de um design system prático.',
          'Operações que preferem parceria direta com engenharia sênior, sem camadas intermediárias.',
        ],
        deliverables: [
          'Aplicação completa em React / Next.js / TypeScript com tipagem estrita e linting configurado.',
          'Biblioteca de componentes e tokens de design alinhados com o Figma.',
          'Estrutura bilíngue ou multilíngue com canonicals, hreflang e metadados localizados.',
          'Camada limpa de integração com APIs, validação de schema e tratamento claro de erros.',
          'Pipeline de CI automatizado (typecheck, lint, build) e deploy estático ou na borda.',
          'Documentação objetiva de entrega para autonomia total do seu time.',
        ],
        process: [
          {
            act: 'ATO I',
            title: 'Escopo & Diagnóstico',
            description:
              'Mapeamos objetivos de produto, código existente e contratos de API para eliminar ambiguidades.',
          },
          {
            act: 'ATO II',
            title: 'Arquitetura & Tokens',
            description:
              'Definimos rotas, tokens visuais, fronteiras de estado e estratégia de renderização.',
          },
          {
            act: 'ATO III',
            title: 'Implementação Iterativa',
            description:
              'Entregamos componentes modulares em ciclos revisáveis com checagem contínua de acessibilidade e velocidade.',
          },
          {
            act: 'ATO IV',
            title: 'Publicação & Autonomia',
            description:
              'Deploy limpo, validação em produção e documentação clara para evolução contínua.',
          },
        ],
        relatedWorkId: 'trilingual-legal-portal',
        faq: [
          {
            question:
              'Exportação estática em Next.js vs. aplicação renderizada no servidor — como escolher?',
            answer:
              'Exportação estática atende muito bem sites institucionais bilíngues, portais editoriais e documentação, servindo HTML pronto na borda sem custo de servidor. Renderização no servidor ou APIs desacopladas fazem sentido para painéis autenticados e fluxos transacionais. Escolhemos a opção mais enxuta para o uso real.',
          },
          {
            question:
              'Quando faz sentido investir em desenvolvimento React e Next.js sob medida em vez de um template pronto?',
            answer:
              'Faz sentido quando o site ou produto exige identidade visual própria, arquitetura bilíngue bem indexada, Core Web Vitals rigorosos, design system reutilizável ou propriedade total do código no Git. Se uma ferramenta pronta resolver bem a fase atual do negócio, avisamos com franqueza.',
          },
          {
            question:
              'Como funciona o processo de desenvolvimento do início até a entrega em produção?',
            answer:
              'Trabalhamos em quatro atos: no Ato I fechamos escopo e contratos de API; no Ato II desenhamos rotas, tokens e fronteiras técnicas; no Ato III entregamos incrementos revisáveis com demos semanais e checagem de acessibilidade; no Ato IV publicamos com CI configurado e documentação para autonomia do seu time.',
          },
          {
            question:
              'O que mais influencia o escopo e o investimento de um projeto web em React e Next.js?',
            answer:
              'O esforço varia conforme o número de templates e fluxos interativos, suporte a mais de um idioma, integrações com APIs ou CMS, profundidade do design system e se o projeto já parte de um design fechado no Figma ou envolve construção conjunta dos componentes.',
          },
          {
            question:
              'Como começar um projeto novo ou trazer a Grimm para um repositório React existente?',
            answer:
              'Envie o contexto do produto, stack atual e objetivos pela página de contato ou por contato@grimmdev.com. Avaliamos o escopo diretamente com você—sem intermediários—e propomos projeto fechado por marcos ou capacidade dedicada semanal.',
          },
        ],
      },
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
      detail: {
        metaTitle: 'Shopify Headless — E-commerce Headless | Grimm',
        metaDescription:
          'Desenvolvimento Shopify headless e loja Shopify personalizada sobre a Storefront API. Catálogo rápido em React, busca facetada e checkout nativo seguro.',
        h1Prefix: 'Desenvolvimento Shopify ',
        h1Emphasis: 'Headless',
        serviceType: 'E-commerce e Arquitetura Commerce Headless',
        chapterLabel: 'CAPÍTULO I · SERVIÇO II // COMMERCE HEADLESS',
        definition:
          'O commerce headless separa a storefront voltada ao cliente do motor de e-commerce, conectando as duas camadas por APIs como a Shopify Storefront API. Essa arquitetura permite controlar renderização, busca de catálogo e layout editorial de forma independente enquanto estoque, preço e checkout seguem ancorados no backend.',
        linkLabel: 'Conhecer desenvolvimento Shopify headless',
        heroCtaLabel: 'Conversar sobre Shopify headless',
        whatItIs: [
          'Projetamos e construímos lojas Shopify personalizadas—tanto temas Liquid sob medida quanto storefronts totalmente desacopladas em React e TypeScript sobre a Shopify Storefront GraphQL API. Separamos conteúdo editorial estável de estado volátil de estoque e preço para manter a navegação rápida sem dessincronização.',
          'Salvo exigências muito específicas, mantemos o checkout ancorado na infraestrutura nativa do Shopify, concentrando o investimento de engenharia onde a marca se destaca: descoberta, catálogo complexo, performance real e integração confiável com ERP.',
        ],
        whoItIsFor: [
          'Marcas limitadas por temas monolíticos que engessam a narrativa visual e a descoberta de produto.',
          'Operações com catálogos extensos, variantes multidimensionais ou filtros facetados exigentes.',
          'Lojas que sofrem com páginas móveis lentas por acúmulo de scripts e aplicativos de terceiros.',
          'Times que precisam integrar Shopify a ERPs, indexadores de busca e regras comerciais customizadas.',
        ],
        deliverables: [
          'Storefront headless em React/TypeScript ou tema Shopify enxuto sob medida.',
          'Consultas Storefront GraphQL tipadas com cache seletivo na borda.',
          'Invalidação orientada a webhooks e persistência resiliente de carrinho entre sessões.',
          'Busca facetada e seletores de variante acessíveis por teclado e dispositivos móveis.',
          'Camada estruturada de integração para catálogo, estoque e sincronização com ERP.',
        ],
        process: [
          {
            act: 'ATO I',
            title: 'Avaliação de Arquitetura',
            description:
              'Validamos com clareza se o desacoplamento headless se paga ou se um tema sob medida é o melhor caminho.',
          },
          {
            act: 'ATO II',
            title: 'Catálogo & Cache',
            description:
              'Desenhamos fragmentos GraphQL, chaves de cache, indexação de busca e webhooks.',
          },
          {
            act: 'ATO III',
            title: 'Construção da Storefront',
            description:
              'Implementamos listagens, página de produto, carrinho e passagem limpa ao checkout nativo.',
          },
          {
            act: 'ATO IV',
            title: 'Virada & Verificação',
            description:
              'Mapa de redirects 301, auditoria de Core Web Vitals e testes ponta a ponta do pedido.',
          },
        ],
        relatedWorkId: 'headless-commerce',
        faq: [
          {
            question:
              'Tema Shopify personalizado vs. loja Shopify headless — quando o headless realmente compensa?',
            answer:
              'Um tema Liquid bem engenheirado tem menos peças móveis e manutenção mais simples para catálogos diretos. O desenvolvimento Shopify headless compensa quando variantes complexas, busca facetada instantânea, múltiplos canais ou liberdade editorial superam os limites de um tema. Se um tema sob medida for melhor para o seu caso, dizemos isso logo na primeira conversa.',
          },
          {
            question:
              'O que envolve uma storefront sobre a Shopify Storefront API e como fica o checkout?',
            answer:
              'Construímos o frontend em React e TypeScript consumindo consultas GraphQL tipadas, com cache seletivo na borda e invalidação via webhooks para manter preço e estoque corretos. O checkout continua no fluxo nativo do Shopify, preservando conformidade PCI, antifraude, frete e meios de pagamento.',
          },
          {
            question:
              'Como funciona o processo de migração para headless sem perder posicionamento orgânico?',
            answer:
              'Preservamos a estrutura de URLs sempre que possível, montamos mapa completo de redirects 301 para rotas alteradas, validamos canonicals e dados estruturados antes da publicação e testamos todo o fluxo de carrinho e pedido antes da virada de DNS.',
          },
          {
            question:
              'Quais fatores mais influenciam o escopo e o custo de um projeto de e-commerce headless?',
            answer:
              'Os principais direcionadores são a complexidade de catálogo e variantes, necessidade de indexação para busca facetada, integrações com ERP ou substituição de apps de terceiros, camada editorial para campanhas, suporte a múltiplos idiomas ou moedas e complexidade da migração atual.',
          },
          {
            question:
              'Como começar se ainda não temos certeza se a nossa loja precisa virar headless?',
            answer:
              'Envie a URL da loja atual, estrutura do catálogo e principais gargalos pela página de contato ou por contato@grimmdev.com. Começamos pelo diagnóstico arquitetural no Ato I para definir o caminho mais racional antes de escrever código.',
          },
        ],
      },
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
      detail: {
        metaTitle: 'Desenvolvimento AEM — Adobe Experience Manager | Grimm',
        metaDescription:
          'Consultoria AEM, migração para AEM as a Cloud Service, blocos em Edge Delivery Services e governança multi-região para portais editoriais corporativos.',
        h1Prefix: 'Desenvolvimento ',
        h1Emphasis: 'Adobe Experience Manager',
        serviceType: 'Engenharia Adobe Experience Manager (AEM)',
        chapterLabel: 'CAPÍTULO I · SERVIÇO III // ADOBE EXPERIENCE MANAGER',
        definition:
          'O Adobe Experience Manager (AEM) é a plataforma corporativa de gestão de conteúdo da Adobe para portais multi-região e multilíngues. O Edge Delivery Services é sua camada de entrega na borda baseada em documentos, combinando fluxos simples de autoria com HTML enxuto e baixa latência.',
        linkLabel: 'Conhecer consultoria e desenvolvimento AEM',
        heroCtaLabel: 'Conversar sobre desenvolvimento AEM',
        whatItIs: [
          'Oferecemos consultoria AEM e engenharia contínua cobrindo migração para AEM as a Cloud Service, Universal Editor e Edge Delivery Services. Nosso foco é transformar ecossistemas multi-região fragmentados em bibliotecas unificadas de blocos que times editoriais publicam com autonomia.',
          'Com vivência em grandes portais internacionais de marcas globais de consumo, desenhamos contratos de componentes, governança de blueprints e pipelines de entrega na borda que mantêm a autoria simples e o HTML enxuto.',
        ],
        whoItIsFor: [
          'Times digitais que operam portais multi-país e multilíngues sobre AEM.',
          'Empresas planejando migração para AEM as a Cloud Service ou adoção de Edge Delivery Services.',
          'Operações editoriais travadas por código duplicado entre mercados e publicação lenta.',
          'Líderes de plataforma que precisam garantir acessibilidade e Core Web Vitals em escala.',
        ],
        deliverables: [
          'Biblioteca modular e acessível de componentes AEM e blocos para Edge Delivery Services.',
          'Modelos de autoria e definições de Universal Editor pensados para editores não técnicos.',
          'Governança multi-região, padrões de localização e apoio à migração estruturada de conteúdo.',
          'Frontend enxuto em CSS e TypeScript livre de clientlibs legadas pesadas.',
          'Guias de autoria e documentação técnica para equipes locais de rollout.',
        ],
        process: [
          {
            act: 'ATO I',
            title: 'Auditoria da Plataforma',
            description:
              'Mapeamos templates atuais, gargalos editoriais, blocos duplicados e fluxos de tradução.',
          },
          {
            act: 'ATO II',
            title: 'Arquitetura de Blocos',
            description:
              'Definimos o catálogo canônico de blocos, tokens visuais e regras de autoria.',
          },
          {
            act: 'ATO III',
            title: 'Implementação & QA',
            description:
              'Desenvolvemos os blocos com acessibilidade estrita, testes entre idiomas e orçamento de velocidade.',
          },
          {
            act: 'ATO IV',
            title: 'Rollout & Capacitação',
            description:
              'Entregamos documentação clara e apoiamos os times regionais nas primeiras publicações.',
          },
        ],
        relatedWorkId: 'aem-platform',
        faq: [
          {
            question:
              'AEM as a Cloud Service clássico vs. Edge Delivery Services — qual faz mais sentido?',
            answer:
              'O AEM as a Cloud Service clássico atende fluxos editoriais complexos, integração intensa com DAM e personalização no servidor onde os times já dependem dos diálogos do AEM Sites. O Edge Delivery Services se destaca em portais editoriais de alto tráfego e marcas multi-região que priorizam Core Web Vitals, autoria baseada em documentos ou Universal Editor e frontend enxuto. Arquiteturas híbridas também funcionam bem em migrações graduais.',
          },
          {
            question:
              'Quando vale unificar sites regionais em uma biblioteca compartilhada de blocos AEM?',
            answer:
              'Compensa assim que mercados locais passam a duplicar componentes ou abrir chamados de desenvolvimento para ajustes rotineiros de página. Uma biblioteca central com governança multi-região preserva tokens de marca e acessibilidade enquanto dá autonomia de publicação para cada país.',
          },
          {
            question:
              'Como funciona um projeto de consultoria AEM, biblioteca de blocos ou migração?',
            answer:
              'Começamos pela auditoria dos templates atuais, blocos duplicados e gargalos de autoria (Ato I), definimos o catálogo de blocos e regras de governança (Ato II), implementamos com orçamento de acessibilidade e velocidade (Ato III) e documentamos o rollout junto aos times locais (Ato IV).',
          },
          {
            question:
              'O que determina o escopo e o custo de um projeto de desenvolvimento ou migração AEM?',
            answer:
              'O escopo depende da quantidade de blocos e modelos de autoria, número de sites regionais e idiomas no blueprint, dívida técnica de clientlibs legadas, volume e estrutura de migração de conteúdo e integrações externas com DAM, analytics ou APIs de commerce.',
          },
          {
            question: 'Como iniciar uma conversa—e a Grimm atua junto a times internos de AEM?',
            answer:
              'Sim. Envie o cenário da sua plataforma AEM e os principais gargalos pela página de contato ou por contato@grimmdev.com. Atuamos tanto em projetos fechados por marcos quanto como capacidade frontend dedicada remota em português e inglês.',
          },
        ],
      },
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
      detail: {
        metaTitle: 'Otimização de Performance e Acessibilidade de Sites | Grimm',
        metaDescription:
          'Auditoria Core Web Vitals e acessibilidade WCAG 2.2 AA com correções diretas no código. Melhore LCP, CLS, INP e contraste sem sacrificar sua identidade.',
        serviceType: 'Performance Web e Acessibilidade Digital',
        chapterLabel: 'CAPÍTULO I · SERVIÇO IV // PERFORMANCE & ACESSIBILIDADE',
        definition:
          'A otimização de performance web mede e reduz gargalos reais nos Core Web Vitals—Largest Contentful Paint (LCP), Cumulative Layout Shift (CLS) e Interaction to Next Paint (INP). Já a engenharia de acessibilidade garante conformidade com a WCAG 2.2 AA em navegação por teclado, semântica HTML, leitores de tela e contraste legível.',
        linkLabel: 'Conhecer otimização de Core Web Vitals e WCAG',
        heroCtaLabel: 'Solicitar auditoria de performance e WCAG',
        whatItIs: [
          'Atmosfera visual nunca pode custar leitura nem velocidade. Conduzimos auditoria Core Web Vitals e auditoria de acessibilidade WCAG—e, principalmente, abrimos os pull requests que corrigem de verdade os gargalos encontrados.',
          'De atrasos de Largest Contentful Paint e saltos de layout causados por fontes até armadilhas de teclado, gestão de foco, atributos ARIA e contraste de cores, entregamos sites mais leves e acessíveis sem descaracterizar a marca.',
        ],
        whoItIsFor: [
          'Times lidando com carregamento lento no mobile, saltos de layout ou interações travadas em campo.',
          'Empresas buscando conformidade prática com WCAG 2.2 AA em produtos e portais públicos.',
          'Sites com identidade visual forte que precisam manter tipografia e imagens ricas dentro de metas rigorosas de velocidade.',
          'Equipes de engenharia que preferem correções no código em vez de um relatório estático sem execução.',
        ],
        deliverables: [
          'Auditoria técnica priorizada cobrindo Core Web Vitals (LCP, CLS, INP) e WCAG 2.2 AA.',
          'Refatoração prática do caminho crítico, imagens, fontes WOFF2 self-hosted e bundle JS.',
          'Navegação por teclado, foco visível, anúncios acessíveis em formulários e contraste validado.',
          'Guardrails de regressão integrados ao CI e aos componentes base do design system.',
          'Relatório objetivo documentando cada correção aplicada e como sustentar o padrão.',
        ],
        process: [
          {
            act: 'ATO I',
            title: 'Perfilamento Técnico',
            description:
              'Analisamos waterfalls de rede, traços da thread principal, semântica DOM e fluxos reais por teclado e leitor de tela.',
          },
          {
            act: 'ATO II',
            title: 'Priorização por Impacto',
            description:
              'Separamos correções estruturais de alto impacto de ajustes cosméticos secundários.',
          },
          {
            act: 'ATO III',
            title: 'Refatoração Direta',
            description:
              'Implementamos as melhorias diretamente no repositório preservando a identidade visual.',
          },
          {
            act: 'ATO IV',
            title: 'Validação & Orçamentos',
            description:
              'Revalidamos em desktop e perfis móveis restritos e deixamos critérios claros para futuros deploys.',
          },
        ],
        relatedWorkId: 'static-font-cdn',
        faq: [
          {
            question:
              'Auditoria e refatoração pontual vs. reconstrução completa — quando cada caminho faz sentido?',
            answer:
              'A maioria dos sites lentos ou com falhas de acessibilidade não precisa ser refeita do zero. A refatoração direcionada faz sentido quando a base técnica é saudável e os gargalos estão em fontes, mídia de hero, scripts bloqueantes ou semântica de componentes. Reconstruir só compensa quando um template legado impede corrigir a estrutura de renderização e DOM.',
          },
          {
            question:
              'O que cobre uma auditoria Core Web Vitals e WCAG 2.2 AA—e vocês aplicam as correções?',
            answer:
              'Combinamos análise de waterfalls de rede e thread principal para LCP, CLS e INP com testes manuais de navegação só por teclado, zoom, contraste e leitor de tela segundo a WCAG 2.2 AA. Preferimos entregar as correções direto em pull requests, ou fechar apenas o diagnóstico inicial como Ato I.',
          },
          {
            question:
              'Como o processo roda sem alterar a identidade visual nem travar entregas do time?',
            answer:
              'Atuamos em pull requests curtos ordenados por impacto—começando por entrega de fontes, pipeline de imagens, agendamento de scripts e componentes compartilhados. Contraste alto, foco visível e HTML semântico valorizam identidades escuras e editoriais sem descaracterizá-las.',
          },
          {
            question:
              'O que influencia o escopo e o custo de um trabalho de performance e acessibilidade?',
            answer:
              'O escopo varia conforme o número de templates e componentes interativos, peso de scripts de terceiros ou restrições de CMS legado, volume de correções WCAG necessárias e se a contratação inclui apenas a auditoria ou também a implementação no código.',
          },
          {
            question: 'O que precisamos enviar para iniciar uma auditoria técnica?',
            answer:
              'Basta compartilhar as URLs em produção, jornadas principais e, se tiver, dados de campo do Search Console pela página de contato ou por contato@grimmdev.com. O acesso ao repositório só entra quando avançamos para inspeção de código e pull requests.',
          },
        ],
      },
    },
  ],
  servicesPage: {
    eyebrow: 'CAPÍTULO I — SERVIÇOS',
    titleStart: 'Engenharia para quem não aceita o ',
    titleEmphasis: 'comum',
    titleEnd: '.',
    intro:
      'Atuamos da concepção técnica ao deploy em produção. Cada serviço abaixo é um capítulo completo, com arquitetura clara e entrega direta.',
    readChapterCta: 'Ler capítulo completo',
    plate: {
      caption: 'FIG. 06 — A MESA DO ARQUITETO',
      badge: 'PRANCHA VI',
      alt: 'Gravura em madeira de mesa de desenho com compasso, régua, manuscrito e lanterna acesa para arquitetura web',
      noteEyebrow: 'NOTA DE OFÍCIO // ESCOPO LIMPO',
      noteBody:
        'Não entregamos apresentações vazias nem protótipos descartáveis. Cada decisão de arquitetura nasce pensando em manutenção real, acessibilidade verificada e operação estável sob carga.',
    },
    closingEyebrow: 'EPÍLOGO — PRÓXIMO PASSO',
    closingSealCaption: 'SELO DE AUTORIA',
    closingTitleStart: 'Vamos estruturar o próximo ',
    closingTitleEmphasis: 'capítulo',
    closingTitleEnd: '?',
    closingBody:
      'Compartilhe o contexto do seu produto, loja ou plataforma. Conversamos direto com quem vai arquitetar e construir a solução.',
    closingCta: 'Começar um projeto',
  },
  serviceDetailPage: {
    backToServices: 'Todos os serviços',
    heroCta: 'Começar um projeto',
    whatItIsEyebrow: '01 // VISÃO GERAL',
    whatItIsTitle: 'O que este capítulo cobre',
    whoItIsForEyebrow: '02 // PERFIL',
    whoItIsForTitle: 'Para quem faz sentido',
    deliverablesEyebrow: '03 // ENTREGÁVEIS',
    deliverablesTitle: 'O que vai para produção',
    processEyebrow: '04 // MÉTODO',
    processTitle: 'Como conduzimos em quatro atos',
    relatedWorkEyebrow: '05 // EM PRODUÇÃO',
    relatedWorkTitle: 'Recorte de arquitetura relacionado',
    relatedWorkCta: 'Ver detalhes do trabalho',
    faqEyebrow: '06 // DÚVIDAS FREQUENTES',
    faqTitle: 'Perguntas frequentes',
    closingEyebrow: 'EPÍLOGO — CONTATO',
    closingSealCaption: 'SELO DE AUTORIA',
    closingTitleStart: 'Pronto para levar isso a ',
    closingTitleEmphasis: 'produção',
    closingTitleEnd: '?',
    closingBody:
      'Envie o contexto técnico, stack atual e objetivos do projeto. Conversa direta com engenharia, sem intermediários.',
    closingCta: 'Falar com a Grimm',
  },
  howWeWorkPage: {
    eyebrow: 'CAPÍTULO V — COMO TRABALHAMOS',
    titleStart: 'Remoto por desenho, ',
    titleEmphasis: 'direto',
    titleEnd: ' por padrão.',
    subcopy:
      'A Grimm é um estúdio independente de engenharia de software em Porto Alegre, Brasil. Você trabalha direto com os engenheiros que arquitetam e constroem o seu projeto. Sem camadas de atendimento, sem repasse para o escuro.',
    whereWeAre: {
      eyebrow: '01 // BASE & FUSO HORÁRIO',
      title: 'Onde estamos',
      body: 'Porto Alegre, Brasil (UTC-3). Sobreposição total com o horário comercial da costa leste dos EUA e uma tarde confortável com a Europa. Comunicação diária em português ou inglês, você escolhe.',
      specs: [
        { label: 'SEDE', value: 'Porto Alegre, Brasil' },
        { label: 'FUSO HORÁRIO', value: 'UTC-3 (Costa Leste EUA & Europa)' },
        { label: 'IDIOMAS', value: 'Português · Inglês' },
        { label: 'FATURAMENTO', value: 'BRL · USD · EUR (Transferência / Wise)' },
      ],
    },
    engagementModels: {
      eyebrow: '02 // CONTRATAÇÃO',
      title: 'Modelos de contratação',
      items: [
        {
          number: '01 // MARCOS',
          title: 'Projeto fechado',
          description:
            'Escopo definido, arquitetura primeiro, entrega em marcos. Ideal para builds novos, migrações e redesigns.',
        },
        {
          number: '02 // CONTÍNUO · MÍN. 10H/SEM',
          title: 'Capacidade dedicada',
          description:
            'Alocação semanal de engenharia para evolução contínua de produto e suporte. Alocação mínima de 10 horas por semana.',
        },
        {
          number: '03 // DIAGNÓSTICO',
          title: 'Auditoria técnica',
          description:
            'Revisão focada de performance, acessibilidade, arquitetura ou setup AEM/Shopify, com plano de ação priorizado.',
        },
      ],
    },
    howProjectRuns: {
      eyebrow: '03 // PROCESSO',
      title: 'Como um projeto anda',
      acts: [
        {
          act: 'ATO I',
          title: 'Escuta & Corte',
          description: 'Mapeamos o gargalo real e fechamos o escopo exato.',
        },
        {
          act: 'ATO II',
          title: 'Arquitetura',
          description:
            'Tokens, fluxos de dados e limites técnicos definidos antes da primeira linha de código.',
        },
        {
          act: 'ATO III',
          title: 'Forja & Código',
          description:
            'Implementação contínua com demos semanais e revisões de performance e acessibilidade.',
        },
        {
          act: 'ATO IV',
          title: 'Entrega',
          description: 'Deploy limpo, documentação e autonomia total para o seu time. Sem lock-in.',
        },
      ],
    },
    communication: {
      eyebrow: '04 // RITMO',
      title: 'Comunicação',
      items: [
        'Async-first: atualizações escritas, demos gravadas, tickets claros.',
        'Checkpoint semanal ao vivo no seu fuso.',
        'Canal direto com os engenheiros, não fila de suporte.',
        'Resposta em até um dia útil.',
      ],
    },
    whatWeNeed: {
      eyebrow: '05 // PARCERIA',
      title: 'O que precisamos de você',
      body: 'Uma pessoa decisora disponível nos checkpoints semanais, acesso à plataforma atual e ao analytics, e honestidade sobre prazos. O resto é com a gente.',
    },
    faq: {
      eyebrow: '06 // PERGUNTAS FREQUENTES',
      title: 'Perguntas frequentes',
      items: [
        {
          question: 'Vocês atendem clientes fora do Brasil?',
          answer:
            'Sim. Brasil e exterior são igualmente nosso mercado. Faturamos em BRL, USD ou EUR, por transferência bancária ou Wise.',
        },
        {
          question: 'Em quais idiomas vocês trabalham?',
          answer: 'Português e inglês, diariamente.',
        },
        {
          question: 'Vocês assinam NDA?',
          answer: 'Sim, antes de qualquer acesso aos seus sistemas.',
        },
        {
          question: 'De quem é o código?',
          answer: 'Seu. Repositório, documentação e credenciais são entregues ao final.',
        },
        {
          question: 'Vocês entram em um time existente?',
          answer: 'Sim, como capacidade dedicada dentro dos rituais e ferramentas do seu time.',
        },
      ],
    },
    closing: {
      eyebrow: 'EPÍLOGO — CONTATO',
      sealCaption: 'SELO DE AUTORIA',
      titleStart: 'Pronto para escrever o próximo ',
      titleEmphasis: 'capítulo',
      titleEnd: '?',
      body: 'Compartilhe o contexto do seu produto, loja ou plataforma. Conversamos direto com quem vai arquitetar e construir a solução.',
      cta: 'Começar um projeto',
    },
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
      stack: 'AEM Cloud Service, Edge Delivery Services, TypeScript, Web Components, GraphQL.',
      image: '/images/plates/plate-aem-armillary.webp',
      imageAlt:
        'Gravura em madeira de esfera armilar entre arcos de pedra simbolizando arquitetura multi-região AEM e Edge Delivery',
      detail: {
        metaTitle: 'Estudo de Caso: Plataforma Global AEM — Grimm',
        metaDescription:
          'Como a Grimm unificou portais regionais em Adobe Experience Manager sob uma biblioteca única de blocos em Edge Delivery Services.',
        headlineStart: 'Uma biblioteca de blocos, ',
        headlineEmphasis: 'todos',
        headlineEnd: ' os mercados.',
        context:
          'Uma marca global de consumo operava dezenas de propriedades regionais em Adobe Experience Manager, cada uma com componentes duplicados, soluções locais e ciclos lentos de publicação para os times locais.',
        problemFull:
          'Os mesmos padrões editoriais eram reconstruídos mercado a mercado. Uma correção em um país não chegava aos outros, a consistência da marca dependia de revisão manual e editores locais esperavam desenvolvimento para mudanças que deveriam ser tarefa de autoria.',
        architectureFull:
          'Unificamos as propriedades sob uma biblioteca única de blocos reutilizáveis em AEM com Edge Delivery Services: blocos semânticos e acessíveis autorados a partir de documentos, taxonomias localizadas e regras de governança que permitem aos times locais publicar dentro das diretrizes da marca sem tocar em código.',
        decisions: [
          'Blocos como unidade de reuso, não templates de página, para os mercados comporem páginas sem bifurcar componentes.',
          'Orçamentos de acessibilidade e performance por bloco, não auditoria depois do lançamento.',
          'Governança editorial desenhada com o time de conteúdo: o que é global, o que é local e quem pode mudar cada coisa.',
        ],
        stackFull:
          'AEM Cloud Service, Edge Delivery Services, TypeScript, Web Components, GraphQL.',
        stackTags: [
          'AEM Cloud Service',
          'Edge Delivery Services',
          'TypeScript',
          'Web Components',
          'GraphQL',
        ],
        outcome:
          'Uma biblioteca para manter em vez de dezenas de variantes, times locais publicando sem ticket de desenvolvimento para mudanças de rotina e experiência editorial consistente entre mercados e idiomas.',
        relatedServiceKey: 'aem',
        ctaTitleStart: 'Opera AEM em vários ',
        ctaTitleEmphasis: 'mercados',
        ctaTitleEnd: '?',
        ctaBody:
          'Compartilhe o cenário atual da sua plataforma AEM e os gargalos editoriais. Conversa direta com quem arquiteta e constrói bibliotecas de blocos.',
        ctaButton: 'Falar com a Grimm',
      },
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
      stack: 'Shopify, Storefront GraphQL API, React, TypeScript, Node.js.',
      image: '/images/plates/plate-commerce-scale.webp',
      imageAlt:
        'Gravura em madeira de balança de mercador e engrenagens de precisão, ilustrando arquitetura de e-commerce headless sobre a Shopify Storefront API',
      detail: {
        metaTitle: 'Estudo de Caso: Storefront Commerce Headless — Grimm',
        metaDescription:
          'Storefront desacoplada sobre a Shopify Storefront API em React, TypeScript e Node.js, com busca facetada sobre a taxonomia real e camada editorial autônoma.',
        headlineStart: 'Uma loja tão rápida quanto a ',
        headlineEmphasis: 'marca',
        headlineEnd: ' é ousada.',
        context:
          'Uma operação de commerce em Shopify tinha superado o tema: catálogo extenso, busca facetada e variantes complexas espremidos em um template monolítico que brigava com cada decisão de design.',
        problemFull:
          'O tema não sustentava a estrutura do catálogo nem a identidade editorial. Busca e filtros eram lentos e limitados, a lógica de variantes era frágil e cada página de campanha exigia cirurgia no tema.',
        architectureFull:
          'Storefront desacoplada sobre a Shopify Storefront API: frontend React e TypeScript, GraphQL para catálogo e carrinho, serviços Node.js para integrações e camada editorial que permite ao marketing publicar páginas de campanha sem envolver desenvolvimento.',
        decisions: [
          'Storefront API como fonte única da verdade do commerce; sem dado de produto duplicado no frontend.',
          'Busca facetada desenhada sobre a taxonomia real do catálogo, não filtros genéricos.',
          'Orçamento de performance por rota, com estratégia de imagem e fonte decidida antes do primeiro componente.',
        ],
        stackFull: 'Shopify, Storefront GraphQL API, React, TypeScript, Node.js.',
        stackTags: ['Shopify', 'Storefront GraphQL API', 'React', 'TypeScript', 'Node.js'],
        outcome:
          'Uma loja que carrega a identidade da marca sem limitação de tema, navegação fluida em catálogo extenso e páginas de campanha publicadas pelo marketing em vez de entrar na fila de desenvolvimento.',
        relatedServiceKey: 'headless',
        ctaTitleStart: 'O tema Shopify ficou ',
        ctaTitleEmphasis: 'pequeno',
        ctaTitleEnd: '?',
        ctaBody:
          'Conte sobre o seu catálogo, variantes e gargalos da loja atual. Ajudamos a avaliar onde o headless realmente compensa e construímos a solução limpa.',
        ctaButton: 'Falar com a Grimm',
      },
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
      stack: 'Edge CDN, WOFF2, Cache-Control imutável, HTTP/3.',
      image: '/images/plates/plate-fonts-compass.webp',
      imageAlt:
        'Gravura em madeira de tipos móveis e rosa dos ventos representando CDN estática de fontes WOFF2 e Core Web Vitals',
      detail: {
        metaTitle: 'Estudo de Caso: CDN Estática de Fontes — Grimm',
        metaDescription:
          'CDN estática dedicada a fontes servindo 80 faces em 26 famílias com subsetting WOFF2, cache imutável de um ano na borda e eliminação de salto de layout (CLS).',
        headlineStart: 'Tipografia sem o ',
        headlineEmphasis: 'salto de layout',
        headlineEnd: '.',
        context:
          'Vários sites de marca carregavam fontes web proprietárias de servidores de origem, pagando em salto de layout, primeira pintura lenta e cache inconsistente entre propriedades.',
        problemFull:
          'Arquivos de fonte pesados servidos da origem causavam CLS e atrasavam a renderização do texto, e cada site resolvia de um jeito, então nenhuma correção se propagava.',
        architectureFull:
          'Uma CDN estática dedicada a fontes: 80 faces em 26 famílias, subsetting WOFF2, servida da borda com cache imutável de um ano e versões fixadas por tag, consumida por todas as propriedades a partir de uma fonte única compartilhada.',
        decisions: [
          'Cache imutável com URLs versionadas: a fonte baixa uma vez e nunca revalida.',
          'Subsetting por família e peso, enviando só os glifos que cada idioma usa.',
          'Fonte única compartilhada para todas as propriedades, fim da divergência por site.',
        ],
        stackFull: 'Edge CDN, WOFF2, Cache-Control imutável, HTTP/3.',
        stackTags: ['Edge CDN', 'WOFF2', 'Cache-Control Imutável', 'HTTP/3'],
        outcome:
          'Fonte deixa de ser variável de performance: sem salto de layout por troca tardia, primeira pintura mais rápida e um lugar só para atualizar uma família em todos os sites de uma vez.',
        relatedServiceKey: 'performance',
        ctaTitleStart: 'As fontes estão pesando nas suas ',
        ctaTitleEmphasis: 'páginas',
        ctaTitleEnd: '?',
        ctaBody:
          'Envie o contexto da sua tipografia e dos seus Core Web Vitals. Auditamos o caminho de renderização e entregamos a solução definitiva.',
        ctaButton: 'Falar com a Grimm',
      },
    },
    {
      id: 'trilingual-legal-portal',
      category: 'web',
      fig: 'FIG. 06',
      plateCaption: 'PRANCHA VI — PORTAL TRILÍNGUE',
      eyebrow: 'ASTRO · TRILÍNGUE (PT/EN/RU) · SEO & GEO',
      shortEyebrow: 'WEB · ASTRO · I18N',
      title: 'Portal Jurídico Trilíngue',
      summary:
        'Portal jurídico editorial de Mateus Szczepanski em português, inglês e russo — 48 rotas estáticas, tipografia latina e cirílica e triagem interativa.',
      architecture:
        'Arquitetura estática em Astro e Tailwind CSS sem peso de hidratação, hreflang bidirecional em 48 rotas localizadas (PT-BR, EN, RU), fontes WOFF2 self-hosted com suporte latino e cirílico, JSON-LD @graph estruturado e roteador de triagem inicial em conformidade com a OAB.',
      problem:
        'Atender estrangeiros, profissionais remotos e famílias binacionais em três idiomas e dois alfabetos sem peso de CMS nem atrito ético.',
      stack: 'Astro, Tailwind CSS, TypeScript, WOFF2 self-hosted, JSON-LD @graph, Cloudflare.',
      image: '/images/plates/plate-legal-codex.webp',
      imageAlt:
        'Gravura em madeira de códice aberto sob balança clássica e meridianos cartográficos representando portal jurídico editorial trilíngue em alfabetos latino e cirílico',
      liveUrl: 'https://mateusszczepanski.com.br/',
      detail: {
        metaTitle: 'Estudo de Caso: Portal Jurídico Trilíngue (Mateus Szczepanski) — Grimm',
        metaDescription:
          'Como a Grimm arquitetou o portal estático trilíngue (PT-BR, EN, RU) em Astro de Mateus Szczepanski com 48 URLs, tipografia latina/cirílica, triagem interativa e SEO/GEO.',
        headlineStart: 'Três idiomas, dois alfabetos, ',
        headlineEmphasis: 'zero',
        headlineEnd: ' excesso.',
        context:
          'O advogado autônomo Mateus Szczepanski (OAB/RS 117.903, Porto Alegre) atende estrangeiros, profissionais remotos, famílias binacionais e empreendedores no Brasil e no exterior — exigindo presença digital editorial em português, inglês e russo sob estrita conformidade com o Provimento 205/2021 da OAB.',
        problemFull:
          'Demandas jurídicas transfronteiriças chegam em português, inglês e russo, distribuídas em seis frentes distintas — de imigração a contratos, imobiliário e trabalho remoto. Temas genéricos costumam quebrar tipografia cirílica, desalinhar URLs traduzidas, carregar JavaScript pesado no cliente ou depender de apelos comerciais incompatíveis com a ética da advocacia.',
        architectureFull:
          'Construímos um portal 100% estático em Astro e Tailwind CSS gerando 48 rotas localizadas (16 páginas distintas em PT-BR, EN e RU) sem ilhas de hidratação pesadas. Um Roteador de Triagem Inicial em JavaScript enxuto permite selecionar a frente jurídica e avançar direto para a página de escopo ou iniciar o atendimento contextualizado, sem backend desnecessário.',
        decisions: [
          'Saída estática em Astro sem ilhas de hidratação, usando JavaScript mínimo no roteador de triagem do hero e accordions nativos <details> nas perguntas frequentes.',
          'Sistema tipográfico WOFF2 self-hosted (Brygada 1918, Golos Text e JetBrains Mono) escolhido para renderização nítida em alfabetos latino e cirílico sem salto visual.',
          'Base completa de SEO internacional e GEO: canonical + hreflang bidirecional (pt-BR, en, ru e x-default), slugs e imagens OG por idioma, sitemap.xml estilizado com XSLT, JSON-LD @graph (WebSite, Attorney e LegalService com alternateName em cirílico) e diretivas explícitas para crawlers de busca e IA no robots.txt.',
          'UX e conteúdo estruturados sob o Provimento 205/2021 da OAB — guias técnicos práticos, glossário jurídico e triagem objetiva sem promessas comerciais.',
        ],
        stackFull:
          'Astro (build estático), Tailwind CSS, TypeScript/JS enxuto, WOFF2 self-hosted (latino + cirílico), ativos WebP, JSON-LD @graph, Cloudflare Edge & Web Analytics.',
        stackTags: [
          'Astro',
          'Tailwind CSS',
          'i18n Trilíngue (PT/EN/RU)',
          'WOFF2 Self-hosted',
          'JSON-LD & GEO',
          'Cloudflare',
        ],
        outcome:
          'Um portal em produção verificável em mateusszczepanski.com.br com carregamento estático instantâneo, hierarquia editorial consistente em latino e cirílico, indexação completa em buscadores e motores de IA nas 48 rotas e fluxo de triagem alinhado à ética profissional.',
        relatedServiceKey: 'web',
        ctaTitleStart: 'Planejando um portal editorial ',
        ctaTitleEmphasis: 'multilíngue',
        ctaTitleEnd: '?',
        ctaBody:
          'Conte os idiomas, a arquitetura de conteúdo e os objetivos do seu projeto. Construímos sites estáticos e aplicações web pensados para busca, acessibilidade e longevidade.',
        ctaButton: 'Falar com a Grimm',
      },
    },
  ],
  workPage: {
    eyebrow: 'CAPÍTULO IV — TRABALHOS',
    titleStart: 'Obras entregues em ',
    titleEmphasis: 'produção',
    titleEnd: '.',
    intro:
      'Cada trabalho é contado pelo problema técnico, pela arquitetura escolhida e pela stack em operação. Projetos sob NDA permanecem anônimos; entregas públicas incluem link em produção.',
    filterAriaLabel: 'Filtrar trabalhos por especialidade',
    filters: {
      all: 'Todos',
      aem: 'AEM',
      headless: 'Headless',
      web: 'Web',
      performance: 'Performance',
    },
    labels: {
      problem: 'PROBLEMA',
      architecture: 'ARQUITETURA',
      stack: 'STACK',
      readCaseCta: 'Ler estudo de caso completo',
      liveSiteCta: 'Ver em produção',
    },
    detailLabels: {
      backToWork: 'Todos os trabalhos',
      visitLiveSite: 'Visitar site em produção',
      contextEyebrow: '01 // CONTEXTO',
      contextTitle: 'Contexto',
      problemEyebrow: '02 // PROBLEMA',
      problemTitle: 'O gargalo técnico',
      architectureEyebrow: '03 // ARQUITETURA',
      architectureTitle: 'Arquitetura',
      decisionsEyebrow: '04 // ESCOLHAS',
      decisionsTitle: 'Decisões que importaram',
      stackEyebrow: '05 // STACK',
      stackTitle: 'Stack em operação',
      outcomeEyebrow: '06 // RESULTADO',
      outcomeTitle: 'Resultado',
      relatedServiceEyebrow: '07 // DISCIPLINA RELACIONADA',
      relatedServiceTitle: 'Conheça o serviço correspondente',
      relatedServiceCta: 'Ler capítulo do serviço',
      closingEyebrow: 'EPÍLOGO — CONTATO',
      closingSealCaption: 'SELO DE AUTORIA',
    },
    emptyState: 'Nenhum trabalho encontrado para este filtro.',
    closingEyebrow: 'EPÍLOGO — PRÓXIMO CAPÍTULO',
    closingSealCaption: 'SELO DE AUTORIA',
    closingTitleStart: 'Tem um desafio técnico ',
    closingTitleEmphasis: 'semelhante',
    closingTitleEnd: '?',
    closingBody:
      'Compartilhe o contexto e as restrições do seu projeto. Avaliamos a arquitetura diretamente com o seu time.',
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
    tocTitle: 'NESTE CAPÍTULO',
    backToBlog: 'Voltar para o blog',
    previousPost: 'Capítulo anterior',
    nextPost: 'Próximo capítulo',
    emptyState: 'Ainda não há artigos publicados neste idioma.',
    publishedOn: 'Publicado em',
    tagsLabel: 'Tópicos',
    relatedEyebrow: 'LEITURA RELACIONADA',
    relatedHeading: 'Serviço e estudo de caso relacionados',
    relatedServiceLabel: 'SERVIÇO RELACIONADO',
    relatedWorkLabel: 'ESTUDO DE CASO RELACIONADO',
    closingEyebrow: 'PRÓXIMO PASSO',
    closingTitle: 'Quer aprofundar um desses temas no seu projeto?',
    closingCta: 'Falar com a Grimm',
    editorialNote: {
      eyebrow: 'LINHA EDITORIAL // NOTAS DE PRODUÇÃO',
      title: 'Escrito a partir de arquiteturas reais, sem ruído.',
      body: 'Cada texto do diário técnico da Grimm documenta padrões que projetamos e auditamos em produção: plataformas Adobe Experience Manager com Edge Delivery Services, storefronts desacopladas sobre a Shopify Storefront API, pipelines estáticos de fontes WOFF2 e remediação de Core Web Vitals e acessibilidade WCAG 2.2 AA. Publicamos menos artigos, porém com trade-offs técnicos completos e aplicáveis.',
      topicsEyebrow: 'DISCIPLINAS COBERTAS',
      topics: [
        {
          title: 'Adobe Experience Manager & Edge Delivery',
          description:
            'Bibliotecas de blocos reutilizáveis, contratos do Universal Editor e governança multi-região.',
          serviceKey: 'aem',
        },
        {
          title: 'Shopify Headless & Storefront GraphQL',
          description:
            'Separação entre camada editorial e estado transacional, busca facetada e checkout nativo.',
          serviceKey: 'headless',
        },
        {
          title: 'Core Web Vitals & WCAG 2.2 AA',
          description:
            'Subsetting estático de fontes, diagnóstico de LCP/CLS, HTML semântico e navegação por teclado.',
          serviceKey: 'performance',
        },
        {
          title: 'Produtos em React, TypeScript & Next.js',
          description:
            'Exports estáticos, aplicações SSR, rotas bilíngues e design systems orientados a tokens.',
          serviceKey: 'web',
        },
      ],
    },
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
    whatsappLabel: 'WhatsApp',
    terminal: {
      command: 'grimm init --contato',
      status: 'canal aberto',
    },
    guideEyebrow: 'ANTES DE CONVERSARMOS // DETALHES PRÁTICOS',
    guideTitle: 'Como iniciar uma conversa técnica objetiva.',
    guideCards: [
      {
        number: '01 // O QUE COMPARTILHAR',
        title: 'Contexto vale mais que um briefing longo',
        body: 'Conte qual é a stack atual (AEM, Shopify, React/Next.js ou legado), qual gargalo precisa ser resolvido primeiro e se existem prazos de lançamento ou restrições de time. Links do site em produção ou staging ajudam na análise inicial.',
      },
      {
        number: '02 // MODELOS DE ATUAÇÃO',
        title: 'Três formatos claros de contratação',
        body: 'Atuamos por projeto fechado em marcos, capacidade semanal dedicada (mínimo de 10 horas/semana) ou auditorias técnicas focadas em Core Web Vitals, acessibilidade WCAG 2.2 AA e arquitetura de plataforma.',
      },
      {
        number: '03 // ENGENHARIA DIRETA',
        title: 'Acesso direto, fuso UTC-3',
        body: 'Sediados em Porto Alegre, RS (UTC-3), atendemos Brasil, América do Norte e Europa. Você conversa direto com o fundador Rhuan Kisiolar e quem escreve o código, em português ou inglês, com faturamento em BRL, USD ou EUR.',
      },
    ],
    howWeWorkLinkLabel: 'Ver como trabalhamos, formatos e perguntas frequentes',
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
    successTitle: 'Mensagem recebida.',
    successNextStep:
      'Registramos o contexto do seu projeto e respondemos a partir de contato@grimmdev.com.',
    backToHomeCta: 'Voltar para o início',
    errorPrefix: 'Não foi possível enviar o formulário agora. Escreva diretamente para',
    validation: {
      nameRequired: 'Informe seu nome (mínimo de 2 caracteres).',
      emailInvalid: 'Informe um endereço de e-mail válido.',
      projectMin: 'Descreva brevemente o projeto (mínimo de 10 caracteres).',
    },
  },
  notFound: {
    eyebrow: '404 // PÁGINA AUSENTE',
    titleStart: 'Um capítulo ',
    titleEmphasis: 'perdido',
    titleEnd: '.',
    body: 'A página solicitada não consta nesta edição. Siga um dos caminhos abaixo para voltar ao livro.',
    homeCta: 'Voltar ao Início',
    servicesCta: 'Ver Serviços',
    contactCta: 'Falar com a Grimm',
    otherLocaleLabel: 'Read in English (EN)',
  },
  footer: {
    navigationTitle: 'CAPÍTULOS',
    contactTitle: 'CONTATO',
    whatsappLabel: 'WhatsApp',
    domainsNote: 'grimmdev.com · grimmdev.com.br',
    location: 'Porto Alegre, Brasil',
  },
};
