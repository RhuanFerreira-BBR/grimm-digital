# Grimm — Brand Guideline

**Grimm** · grimmdev.com · grimmdev.com.br
Empresa de tecnologia e desenvolvimento de produtos digitais.

> Contos sombrios, código luminoso.

Este documento é a referência visual e verbal da Grimm para site, landing pages, redes sociais, apresentações e propostas. A última seção traz um prompt pronto para colar no Google Stitch.

## 1. Essência da marca

### Conceito

**Conto sombrio editorial + terminal.**

A Grimm nasce de duas referências: os contos dos irmãos Grimm e o universo sombrio e artesanal de Hollow Knight. O resultado não é terror de Halloween. É o clima de um livro antigo de contos aberto à luz de vela, construído com a precisão de uma interface de desenvolvedor.

De um lado: papel envelhecido, gravura em madeira, capitular, capítulos numerados, selo de cera. Do outro: fonte mono, grid preciso, linhas de comando, cursor, labels técnicos e performance.

### Personalidade

- **Sombria, não assustadora.** Mistério e atmosfera, nunca gore, susto ou kitsch.
- **Editorial, não decorativa.** Cada elemento parece página de livro, não enfeite de festa temática.
- **Tecnológica, não genérica.** Nada de roxo de startup, gradiente neon, vidro fosco ou ilustração 3D sorrindo.
- **Artesanal e precisa.** Feita à mão no detalhe, engenharia rigorosa por baixo.
- **Direta.** Frases curtas, promessa clara, sem exagero de terror nem jargão vazio.

### Teste rápido de marca

Antes de aprovar qualquer tela, pergunte:

1. Parece uma página de livro antigo ou um template de SaaS?
2. O âmbar de vela é o único ponto de luz quente da tela?
3. Há pelo menos um detalhe de terminal: mono, capítulo, comando ou grid visível?
4. Se tirar a cor, a tipografia sozinha ainda diz Grimm?

Se duas respostas forem não, refaça.

## 2. Logo

### Assinatura principal

Wordmark **GRIMM** em serifada display, caixa alta, tracking largo.

- Fonte: Fraunces ou Instrument Serif, peso 500–600.
- Letter-spacing: `0.18em` a `0.28em`.
- Cor: Bone `#EDE6DA` sobre Ink, ou Ink sobre Bone. Nunca branco puro.
- Opcional: um ponto âmbar após o nome, `GRIMM.` com o ponto em Candle `#D9A441`, como chama ou ponto final de conto.

### Selo

Selo circular, como lacre de cera ou carimbo de capítulo, com um **G** serifado ou uma chama de vela minimalista no centro.

- Uso: favicon, avatar, assinatura de e-mail, rodapé, loading, marca d'água.
- Traço fino em Bone ou Candle sobre Ink; versão em Wax `#8A1F2D` só para momentos de assinatura, como CTA final ou página de contato.
- Não detalhar demais: o selo precisa ser legível a 16 px.

### Área de respiro e tamanho mínimo

- Respiro mínimo ao redor do logo: a altura da letra G em todos os lados.
- Wordmark digital: mínimo de 72 px de largura. Abaixo disso, use só o selo.
- Nunca encostar o logo em borda, foto ou outro elemento sem respiro.

### Usos proibidos

- Não distorcer, inclinar, aplicar sombra, contorno, gradiente ou efeito 3D.
- Não trocar a serifada por fonte sans, script ou fonte de terror.
- Não usar roxo, neon, laranja de Halloween ou verde slime.
- Não colocar o logo sobre foto movimentada sem véu Ink a 70% ou mais.
- Não adicionar abóbora, morcego, teia, caveira ou qualquer clichê de Halloween.

## 3. Cores

Paleta fechada de cinco cores. Não introduzir cor nova sem atualizar este guideline.

| Nome | Hex | Papel | Proporção |
| --- | --- | --- | --- |
| Ink | `#0A0A0B` | Fundo principal | 65% |
| Bone | `#EDE6DA` | Texto e linhas | 25% |
| Candle | `#D9A441` | Destaque, CTA, luz | 5% |
| Wax | `#8A1F2D` | Selo, assinatura | 3% |
| Moss | `#5A6650` | Detalhe secundário | 2% |

### Papéis de uso

- **Ink `#0A0A0B`** — fundo quase preto, nunca preto puro `#000000` em grandes áreas. Superfícies elevadas usam Ink clareado: `#121214` e `#17181A`.
- **Bone `#EDE6DA`** — texto principal, como papel envelhecido. Nunca branco puro `#FFFFFF`. Texto secundário: Bone a 70%; texto terciário e legendas: Bone a 50%.
- **Candle `#D9A441`** — âmbar de vela. É a luz da marca: CTA primário, itálico de destaque no título, links em hover, cursor, chama do selo, número de capítulo ativo. Um ponto de luz por tela; se tudo é âmbar, nada é.
- **Wax `#8A1F2D`** — vermelho de lacre de cera. Uso pontual e cerimonial: selo, linha de assinatura, estado de erro sóbrio, detalhe de capítulo final. Nunca como fundo de seção inteira nem como CTA principal.
- **Moss `#5A6650`** — verde musgo de floresta. Detalhes secundários: tags, ícones de apoio, sucesso discreto, borda de card em hover alternativo. Nunca competir com o Candle.

### Combinações aprovadas

- Bone sobre Ink: texto principal.
- Ink sobre Candle: texto do botão primário.
- Candle sobre Ink: destaque, links, labels de capítulo.
- Bone sobre Wax: texto dentro do selo, em tamanhos grandes.
- Moss sobre Ink: apenas elementos grandes ou decorativos, nunca texto corrido pequeno.

### Combinações proibidas

- Branco puro sobre preto puro.
- Roxo, violeta, azul neon, rosa ou gradiente multicolorido.
- Candle sobre Bone em texto pequeno: contraste insuficiente.
- Wax e Candle lado a lado em áreas grandes: vibra e vira festa junina.

## 4. Tipografia

Três famílias, três funções. Não misturar papéis.

| Função | Fonte | Alternativa | Uso |
| --- | --- | --- | --- |
| Display | Fraunces | Instrument Serif | Títulos, capitular, logo |
| Texto e UI | Inter | Space Grotesk | Corpo, botões, navegação |
| Mono | JetBrains Mono | IBM Plex Mono | Labels, capítulos, código |

### Display serifada

- Títulos com peso 400–600, entrelinha curta, `line-height: 1.05`.
- Palavra de destaque em **itálico Candle**, uma por título. Exemplo: Contos *sombrios*, código luminoso.
- Caixa alta só no logo e em títulos curtos de capítulo. Título longo em caixa alta cansa e perde o ar editorial.

### Texto e interface

- Corpo em Inter 400, `16–18px`, `line-height: 1.6`, largura máxima de leitura de 65 caracteres.
- Botões e navegação em Inter 500, `14–15px`.
- Nunca justificar texto. Alinhamento à esquerda, como página de livro bem composta.

### Mono

- Labels de capítulo, eyebrows, números, código, terminal e metadados.
- Caixa alta, `11–12px`, `letter-spacing: 0.14em`.
- Exemplo: `CAPÍTULO II — SERVIÇOS`, `~/grimm $ iniciar-projeto`.

### Escala sugerida

| Estilo | Tamanho | Fonte | Peso |
| --- | ---: | --- | ---: |
| Display XL | 64–88px | Fraunces | 500 |
| H1 | 48–64px | Fraunces | 500 |
| H2 | 36–44px | Fraunces | 500 |
| H3 | 24–28px | Fraunces | 500 |
| Corpo | 16–18px | Inter | 400 |
| Pequeno | 14px | Inter | 400 |
| Label mono | 11–12px | JetBrains Mono | 500 |

## 5. Linguagem visual

### Estrutura de capítulo

O site é um livro. Cada seção é um capítulo.

- Eyebrow mono no topo da seção: `CAPÍTULO I`, `CAPÍTULO II`, em algarismos romanos.
- Título serifado logo abaixo, com uma palavra em itálico âmbar.
- Linha fina Bone a 15% separando capítulos, como régua de página antiga.
- Primeiro parágrafo de seção importante pode abrir com **capitular**: primeira letra grande, serifada, em Candle, ocupando três linhas.

### Textura e atmosfera

- **Grão de papel** sutil sobre o fundo Ink, opacidade baixa. Textura, não sujeira.
- **Vinheta** suave nas bordas do hero, escurecendo os cantos como luz de vela.
- **Névoa** em camadas com parallax muito leve no hero e no CTA final. Nunca sobre texto.
- Brilho quente radial atrás do elemento principal, como halo de vela, em Candle a 8–12% de opacidade.

### Ilustração e imagem

- Gravura em madeira, xilogravura e linha fina são a linguagem de imagem da Grimm: floresta, lua cheia, torre com janela acesa, caminho entre árvores, vela, chave, corvo discreto.
- Ilustrações emolduradas como prancha de livro antigo: moldura fina dupla, legenda mono abaixo, exemplo `FIG. 01 — A FLORESTA`.
- Fotografia só se for escura, editorial e sem pessoas sorrindo para a câmera. Na dúvida, ilustre.
- Proibido: foto stock corporativa, aperto de mão, equipe rindo em escritório claro, ilustração 3D fofa, emoji como ícone.

### Ícones

- Traço fino, 1.5px, cantos levemente arredondados, cor Bone ou Candle.
- Ícones funcionais simples: seta, mais, externo, terminal, chama, chave, livro.
- Sem ícone preenchido colorido, sem duotone roxo, sem pacote genérico de SaaS.

### Molduras e detalhes

- Moldura de página antiga em cards de destaque: borda fina externa e interna com respiro entre elas.
- Selo de cera como assinatura visual no fim de seções importantes e no CTA.
- Ornamento tipográfico discreto entre capítulos: `✦`, `— ◆ —` ou linha com ponto central. Um por seção, no máximo.

## 6. Layout

- Container máximo de 1200px, margens laterais de 24px no mobile e 48px no desktop.
- Grid de 12 colunas no desktop, 4 no mobile. Respiro generoso: seções com 96–144px de padding vertical no desktop.
- Escala de espaçamento em múltiplos de 4: 4, 8, 12, 16, 24, 32, 48, 64, 96, 144.
- Bordas finas de 1px, Bone a 12–18%. Raio de canto pequeno: 4px em botões e inputs, 8px em cards. Nada de pílula gigante nem card muito arredondado.
- Sombras quase inexistentes. Profundidade vem de borda, textura e halo de vela, não de sombra difusa de template.
- Assimetria editorial é bem-vinda: título deslocado, prancha ilustrada ao lado do texto, número de capítulo grande e apagado ao fundo.

## 7. Componentes

### Botões

- **Primário:** fundo Candle, texto Ink, Inter 500, raio 4px, padding 14px 28px. Hover: clareia levemente e ganha halo âmbar suave. É o único botão âmbar por tela.
- **Secundário:** fundo transparente, borda Bone a 30%, texto Bone. Hover: borda Bone cheia e texto Candle.
- **Link de texto:** Bone com sublinhado fino deslocado; hover em Candle, com seta `→` que desliza 4px.
- Foco visível sempre: contorno Candle de 2px com offset de 3px.

### Cards

- Fundo `#121214`, borda Bone a 12%, raio 8px, padding 32px.
- Número ou label mono no topo, título serifado, texto Inter em Bone a 70%.
- Hover: borda sobe para Bone a 30% ou Candle a 50%, e o card levanta 2px. Sem sombra colorida.
- Card de serviço em formato de sumário de livro: número romano, título, linha pontilhada até a página, como índice antigo.

### Navegação

- Barra fixa translúcida Ink a 85% com blur leve e borda inferior Bone a 10%.
- Logo à esquerda, links Inter 14px, CTA primário pequeno à direita.
- Link ativo em Candle. No mobile, menu em tela cheia Ink com links serifados grandes, como sumário.

### Inputs e formulário

- Fundo `#121214`, borda Bone a 20%, texto Bone, placeholder Bone a 40%, raio 4px.
- Label mono caixa alta acima do campo.
- Foco: borda Candle. Erro: borda Wax com mensagem clara em Bone, sem vermelho neon.
- Botão de envio é o primário âmbar da tela.

### Terminal decorativo

Elemento de assinatura tech da marca, usado com moderação no hero ou na seção de processo.

- Janela Ink mais clara, borda Bone a 15%, três pontos discretos no topo, sem cores de semáforo saturadas.
- Texto JetBrains Mono 13px, comando em Bone, saída em Bone a 60%, cursor bloco piscando em Candle.
- Conteúdo plausível e sóbrio, exemplo: `$ grimm build --producao` e `✓ deploy concluído`. Sem piada forçada.

### Rodapé

- Ink, linha fina superior, logo e selo, navegação em colunas, contato e domínios grimmdev.com e grimmdev.com.br.
- Assinatura final em mono: `© GRIMM — CONTOS SOMBRIOS, CÓDIGO LUMINOSO`.

## 8. Motion

Movimento contido, como virar página à luz de vela. Nada pula, gira ou persegue o cursor.

- **Reveal:** elementos sobem 12–16px com fade, 500–700ms, easing suave, ao entrar na tela. Como virada de página, não como apresentação de slides.
- **Névoa:** parallax muito leve, deslocamento máximo de 20px, só no hero e no CTA.
- **Flicker de vela:** apenas na chama do selo ou em ponto de luz decorativo, variação de opacidade entre 85% e 100%. Nunca em texto, botão ou fundo inteiro.
- **Hover:** transições de 150–250ms em cor, borda e seta.
- **Cursor do terminal:** pisca em ritmo calmo, 1s.
- Respeitar `prefers-reduced-motion`: sem parallax, sem flicker, reveal vira fade simples ou nada.

## 9. Tom de voz e conteúdo

### Voz

Sombria elegante, direta e confiante. A Grimm fala como quem conta uma história bem construída e entrega software bem construído. O clima vem da escolha de palavras, não de ameaça ou exagero.

- Frases curtas. Verbos fortes. Zero enrolação corporativa.
- Referência a conto com moderação: capítulo, história, floresta, luz, caminho. Uma metáfora por seção basta.
- Tecnologia nomeada com precisão: stack, plataforma e resultado prático, sem buzzword vazia.
- Português claro no site brasileiro; inglês equivalente quando o público for internacional, mantendo o mesmo clima.

### Headline de referência

> Contos sombrios, código luminoso.

Versão em inglês: *Dark tales, bright code.*

Variações aprovadas para seções e campanhas, sem trocar a principal:

- Era uma vez, em produção.
- Onde contos sombrios viram produtos digitais.
- O medo fica na história. O código é impecável.
- Não tenha medo do escuro. Tenha medo de site lento.

### Exemplos de CTA

- Começar um projeto
- Contar sua história
- Ver os capítulos, para navegar até serviços ou cases
- Falar com a Grimm

Evitar: "Solicite uma cotação grátis agora!!!", "Clique aqui", urgência falsa e caixa alta gritada.

### Serviços a comunicar

- Desenvolvimento web e experiências digitais
- E-commerce e commerce headless
- Adobe Experience Manager, AEM
- Shopify
- React e TypeScript
- Performance, acessibilidade e qualidade de entrega

### Regras de conteúdo

- Não citar marcas de clientes, empregadores ou parceiros sem autorização explícita.
- Não inventar números, resultados, depoimentos, prêmios ou clientes.
- Case sem número confirmado se conta pelo problema, pela solução e pela stack.
- Preço, prazo e escopo só aparecem quando forem reais e aprovados.

## 10. Acessibilidade

Atmosfera nunca pode custar leitura.

- Texto Bone sobre Ink e Ink sobre Candle são as combinações principais e têm contraste alto.
- Candle sobre Ink só em texto grande, label ou elemento interativo com reforço de borda ou sublinhado.
- Moss e Wax não carregam texto pequeno sozinhos.
- Foco de teclado sempre visível, contorno Candle de 2px com offset.
- Área de toque mínima de 44px em botões e links de navegação mobile.
- Não depender só de cor para indicar estado: erro, sucesso e link ativo também mudam texto, borda ou ícone.
- `prefers-reduced-motion` desliga parallax, flicker e reveal animado.
- Imagens ilustrativas com texto alternativo descritivo; textura e névoa são decorativas e fora da leitura de tela.

## 11. Faça e não faça

### Faça

- Fundo Ink, texto Bone, um ponto de luz Candle por tela.
- Seções como capítulos, com eyebrow mono e título serifado.
- Gravura emoldurada como prancha de livro, com legenda mono.
- Um detalhe de terminal por página: comando, cursor ou label técnico.
- Espaço em branco generoso, mesmo sendo fundo escuro. Escuro também respira.
- Itálico âmbar em uma palavra do título, nunca no título inteiro.

### Não faça

- Halloween: abóbora, morcego, teia, sangue, fonte de terror, verde slime.
- Startup genérica: roxo, gradiente neon, vidro fosco, blob 3D, ilustração fofa.
- Foto stock de equipe sorrindo, aperto de mão, escritório claro.
- Branco puro, preto puro, sombra difusa pesada, card muito arredondado.
- Flicker em texto, névoa sobre leitura, motion que distrai do conteúdo.
- Número, cliente ou depoimento inventado para preencher layout.

## 12. Tokens prontos para copiar

### CSS

```css
:root {
  --grimm-ink: #0A0A0B;
  --grimm-ink-soft: #121214;
  --grimm-ink-raised: #17181A;
  --grimm-bone: #EDE6DA;
  --grimm-bone-70: rgba(237, 230, 218, 0.70);
  --grimm-bone-50: rgba(237, 230, 218, 0.50);
  --grimm-line: rgba(237, 230, 218, 0.14);
  --grimm-candle: #D9A441;
  --grimm-wax: #8A1F2D;
  --grimm-moss: #5A6650;

  --font-display: "Fraunces", "Instrument Serif", Georgia, serif;
  --font-sans: "Inter", "Space Grotesk", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", "IBM Plex Mono", monospace;

  --radius-sm: 4px;
  --radius-md: 8px;
  --container: 1200px;
}
```

### Tailwind

```js
// tailwind.config — theme.extend
colors: {
  ink: { DEFAULT: "#0A0A0B", soft: "#121214", raised: "#17181A" },
  bone: "#EDE6DA",
  candle: "#D9A441",
  wax: "#8A1F2D",
  moss: "#5A6650",
},
fontFamily: {
  display: ["Fraunces", "Instrument Serif", "Georgia", "serif"],
  sans: ["Inter", "Space Grotesk", "system-ui", "sans-serif"],
  mono: ["JetBrains Mono", "IBM Plex Mono", "monospace"],
},
borderRadius: { sm: "4px", md: "8px" },
maxWidth: { container: "1200px" },
```

## 13. Prompt para o Google Stitch

Cole o bloco abaixo no Google Stitch como contexto inicial do projeto. Depois peça as telas uma a uma, por exemplo: "Now design the services page following the same system." Mantenha o bloco fixo em toda conversa nova para o Stitch não derivar para template genérico.

```text
Design a website for GRIMM (grimmdev.com), a technology and software
development company. Brand concept: dark editorial tale + terminal.
The mood is an old storybook of dark tales read by candlelight, built
with the precision of a developer interface. Elegant and mysterious,
never Halloween, never horror kitsch, never generic startup.

COLORS (use only these):
- Ink #0A0A0B: main background, near-black, never pure black
- Surface #121214 / #17181A: raised cards and panels
- Bone #EDE6DA: main text, aged paper, never pure white;
  secondary text Bone at 70%, captions at 50%, hairlines at 14%
- Candle #D9A441: amber candlelight accent, primary CTA, one italic
  highlighted word per headline, links on hover, chapter numbers.
  Only one warm light point per screen.
- Wax #8A1F2D: wax-seal red, tiny ceremonial details only
- Moss #5A6650: forest green, rare secondary details only
No purple, no neon, no gradients, no glassmorphism.

TYPOGRAPHY:
- Display: Fraunces or Instrument Serif, weight 500, tight leading.
  One word per headline in italic Candle amber.
- Body and UI: Inter, 16-18px, line-height 1.6, left aligned.
- Mono: JetBrains Mono, 11-12px, uppercase, letter-spacing 0.14em,
  for chapter labels, captions, numbers and terminal text.
- Logo: GRIMM in uppercase serif, wide letter-spacing 0.22em,
  Bone on Ink, optional amber period. Plus a circular seal with a
  serif G or a minimal candle flame, for favicon and footer.

VISUAL LANGUAGE:
- The site is a book: every section is a chapter with a mono eyebrow
  like "CAPÍTULO I — SERVIÇOS", serif headline, thin hairline rule.
- Drop cap on the first paragraph of key sections, amber serif.
- Subtle paper grain and soft vignette over the Ink background.
- Warm radial candle glow behind the main hero element, very faint.
- Illustrations are woodcut engravings and fine line art: forest,
  full moon, tower with one lit window, path, candle, key.
  Frame them like plates in an old book, double hairline frame,
  mono caption below like "FIG. 01 — A FLORESTA".
- One terminal detail per page: dark window, mono command,
  blinking amber block cursor, e.g. "$ grimm build --producao".
- Thin 1px borders, small radii (4px buttons/inputs, 8px cards),
  almost no drop shadows. Depth from borders, texture and glow.
- Generous spacing, 1200px container, sections with large vertical
  padding. Editorial asymmetry is welcome.

COMPONENTS:
- Primary button: Candle background, Ink text, 4px radius.
  Secondary: transparent, Bone 30% border, Bone text.
- Cards: #121214 background, Bone 12% border, 8px radius, mono
  number on top, serif title, Bone 70% body. Service cards look
  like a book table of contents with roman numerals and dotted leaders.
- Sticky nav: Ink 85% with light blur, hairline bottom border,
  logo left, links center/right, small amber CTA.
- Inputs: #121214, Bone 20% border, mono uppercase label above,
  amber border on focus, wax red border on error.
- Footer: hairline top border, logo and seal, link columns,
  mono signature line.

MOTION (describe subtly, do not over-animate):
- Gentle fade-and-rise reveal on scroll, like turning a page.
- Very light fog parallax in hero and final CTA only, never over text.
- Candle flicker only on the seal flame, never on text or buttons.
- Respect prefers-reduced-motion.

CONTENT AND TONE (site language: Brazilian Portuguese):
- Headline: "Contos sombrios, código luminoso." with "sombrios"
  in italic amber.
- Voice: dark, elegant, direct, confident. Short sentences.
  One tale metaphor per section at most. No horror exaggeration.
- Services: web development, e-commerce and headless commerce,
  Adobe Experience Manager (AEM), Shopify, React and TypeScript,
  performance and accessibility.
- CTAs: "Começar um projeto", "Contar sua história",
  "Falar com a Grimm".
- Do NOT invent clients, logos, metrics, testimonials or awards.
  No client brand names anywhere.

NEVER USE:
Halloween imagery (pumpkins, bats, cobwebs, blood), horror fonts,
purple startup gradients, neon, glassmorphism, 3D blobs, cute
illustrations, stock photos of smiling teams, pure white, pure
black, heavy shadows, pill buttons, emoji icons.

ACCESSIBILITY:
Bone on Ink and Ink on Candle for main text. Visible amber focus
outline. Minimum 44px touch targets. Never rely on color alone.
```

### Variações rápidas para pedir telas

Depois do bloco principal, peça uma tela por vez mantendo o sistema:

- `Design the homepage: hero with engraving plate and terminal, chapter I services as book index, chapter II stack with drop cap, chapter III process in four steps, final CTA with wax seal.`
- `Design the services page following the same system, one chapter per service.`
- `Design the contact page: short form, seal, mono labels, amber primary button.`
- `Design the mobile version of the homepage, full-screen menu like a book table of contents.`

Se o Stitch derivar para roxo, foto stock ou Halloween, responda corrigindo com a regra quebrada, por exemplo: `Remove the purple gradient and stock photo. Use Ink background, Bone text, Candle amber accent and a woodcut engraving plate, as defined in the brand system.`
