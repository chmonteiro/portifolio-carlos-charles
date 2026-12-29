# Design · Identidade CH

Tokens em `src/styles/index.css` (`@theme`). Este arquivo registra as decisões; o código é a fonte dos valores.

## Marca

- **Símbolo:** o C é um meio-anel que abraça a haste do H. Grade de 32, traço único de 5, 4 unidades de espaço negativo entre C e H (≈2 px em 16 px). Uma cor, sem gradiente ou sombra.
- **Arquivos:** `src/components/brand/markPaths.ts` (caminhos), `Mark.tsx` (símbolo e lockup), `public/favicon.svg`.
- **Lockup:** símbolo laranja + "Carlos Charles" em Archivo 112% / 700. No cabeçalho e no rodapé.
- O logo não anima. O CH grande do hero é ilustração: desenhado em linha uma vez na entrada, com a barra do H como único traço laranja.

## Cor

Estratégia contida: neutros grafite + um acento.

| Token | Valor | Uso |
|---|---|---|
| `bg` | #0B0B0C | Fundo |
| `surface-1/2/3` | #111113 / #17171A / #1F1F23 | Profundidades de superfície |
| `line` / `line-strong` | #26262B / #36363D | Bordas e linhas |
| `fg` / `fg-2` / `fg-3` | #F2F1EE / #A6A6AC / #83838B | Texto principal, apoio e metadados (≥4,5:1) |
| `accent` | #FF5A1F | Ação, estado ativo, marca |
| `accent-ink` | #0B0B0C | Texto sobre laranja (6,3:1) |

O laranja aparece em botões principais, indicador da navegação, progresso do scroll, "decisão." no hero, resultados e no campo de contato. O contato é a única área inteiramente laranja.

## Tipografia

Uma família, Archivo (variável em peso e largura), mais JetBrains Mono só para tabelas de dados.

- `.display`: largura 125%, peso 800, tracking −0,03em. Títulos de seção e hero.
- `.heading`: largura 112%, peso 700. Títulos de card e subtítulos.
- `.meta`: largura 85%, peso 500, sem caixa alta. Rótulos, datas e status.
- Texto corrido em largura normal, 16–20 px, entrelinha 1,6, medida até ~60ch.

## Componentes

- Botões em pílula: `primary` (laranja), `secondary` (borda), `ink` (escuro sobre laranja). Altura 44–48 px.
- Vitrine de projetos: `src/data/covers.ts` define a ordem; os dois primeiros cards ocupam a linha inteira, em lados alternados, e os demais ficam em duas colunas. Capa 3:2 no topo, zoom de 1,03 e fio laranja no hover (500 ms).
- Capas em `src/assets/projects/<slug>.webp` (1800×1200) e `<slug>-900.webp`. Telas reais do projeto com dados fictícios, sem recolorir a interface; o laranja CH entra só no cenário. Sem tela real, ilustração do fluxo, identificada no card.
- Cards em `surface-1`, borda `line`, raio 20 px; hover troca a borda para `line-strong`.
- Listas e grades separadas por linhas de 1 px (`gap-px` sobre `bg-line`), sem sombras decorativas.
- Sem eyebrows, numeração de seções, vidro decorativo, texto em gradiente ou brilho neon.

## Movimento

Curvas: `--ease-out` cubic-bezier(0.23, 1, 0.32, 1) e `--ease-in-out` cubic-bezier(0.77, 0, 0.175, 1).

- Hero: entrada única; título lidera (0/90/160 ms, 600 ms, 16 px), apoio a 240–360 ms.
- Projetos: cada card entra uma vez ao aparecer (600 ms, 24 px).
- Experiência: a linha da trajetória se preenche com o scroll.
- Navegação: indicador desliza entre as seções (250 ms).
- Botões: pressionar em scale 0,97 / 150 ms; hover de cor em 200 ms; movimento de hover só com mouse.
- `prefers-reduced-motion`: sem deslocamentos nem desenho do CH; tudo aparece direto.

## Elementos de RPG

Só com dados reais: "Missão concluída" nos estudos publicados, contagem de missões no painel de status, especialização por número de projetos que comprovam cada habilidade, progressão na linha do tempo.
