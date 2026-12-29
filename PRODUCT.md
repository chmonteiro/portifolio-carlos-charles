# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Recrutadores e gestores técnicos de vagas em Análise de Dados, BI e Desenvolvimento, avaliando em poucos minutos se o perfil resolve problemas reais.
- Clientes de freelance que procuram dashboards, automações e sites.

## Product Purpose

Portfólio pessoal de Carlos Charles, analista de dados e desenvolvedor web em São Paulo. Apresenta quem ele é, os problemas que resolve, os projetos que comprovam isso (estudos de caso) e como entrar em contato. Sucesso é o visitante entender o perfil, abrir um estudo de caso e chegar ao contato.

## Positioning

Fica entre dados, negócio e tecnologia: transforma planilhas e relatórios em indicadores confiáveis e sistemas que funcionam. A prova vem de projetos reais com evidência verificável, não de notas de habilidade.

## Capabilities and Constraints

- Página única com scroll contínuo e âncoras; estudos de caso em rotas por hash (`#/projetos/<slug>`).
- Conteúdo centralizado em `src/data/profile.ts` e `src/data/cases.ts`.
- Contato por e-mail (copiar ou escrever), LinkedIn e GitHub. Não há formulário.
- Publicado na Vercel (`carlos-charles.vercel.app`); o GitHub Pages também publica a partir da `main`.

## Brand Commitments

- Iniciais CH como marca. Laranja como cor de destaque sobre fundo escuro. (Pedido explícito do dono.)
- Elementos de RPG só como detalhe contextual baseado em dados reais (missões concluídas, especialização por evidência, progressão). Sem níveis ou barras fictícias.
- Frase de marca: "Dados que viram decisão."

## Evidence on Hand

- Estudos de caso SIRESP, LS Plataform e SIGA em `src/data/cases.ts`, com fontes indicadas no arquivo.
- SIRESP: validação de 2.194 linhas × 23 colunas, 100% idêntica ao tratamento manual (documentação técnica da automação).
- LS Plataform: 7 consultas do Power Query migradas para Python; 385 testes automatizados aprovados.
- Foto: `src/assets/carlos-charles.webp`.
- Ausente, não inventar: tempo economizado (não medido), capturas de tela dos sistemas privados, detalhes técnicos do SIGA, estudo de caso com Power BI.

## Product Principles

1. Prova antes de afirmação: todo número na tela vem de um projeto.
2. Profissional primeiro; o RPG é um detalhe memorável, não a moldura.
3. Nada de dados de saúde ou de cliente reais na tela.

## Accessibility & Inclusion

WCAG 2.1 AA: contraste, navegação por teclado, foco visível, `prefers-reduced-motion` respeitado. (Inferido do histórico do projeto.)
