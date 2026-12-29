/* Capas dos projetos: 1800×1200, com versão de 900 px para telas menores. */
const files = import.meta.glob<string>('../assets/projects/*.webp', { eager: true, import: 'default' })

type Cover = { slug: string; alt: string; note?: string }

/* Ordem da vitrine: o primeiro ocupa a linha inteira. */
export const covers: Cover[] = [
  {
    slug: 'ls-plataform',
    alt: 'LS Plataform em um notebook, com gráficos de títulos vencidos e faturamento por região, e no celular, com os indicadores da carteira.',
    note: 'Telas reais, dados fictícios',
  },
  {
    slug: 'finance-chang',
    alt: 'Três celulares com o Finance Chang: extrato, resumo com saldo atual e metas.',
    note: 'Telas reais, dados fictícios',
  },
  {
    slug: 'freteiros',
    alt: 'Duas telas do módulo Freteiros: gráfico de fretes por quinzena e lista de viagens com KM, valor do frete e status.',
    note: 'Telas reais, dados fictícios',
  },
  {
    slug: 'siresp',
    alt: 'Relatório de cota hierárquico em papel e, sobre ele, a base tratada com a coluna Aproveitamento em destaque.',
    note: 'Ilustração, dados fictícios',
  },
  {
    slug: 'siga',
    alt: 'Cinco planilhas, uma por central de regulação, reunidas em uma base única.',
    note: 'Ilustração do fluxo',
  },
  { slug: 'veritus-tech', alt: 'Site da Veritus Tech em duas janelas: página inicial e seção de soluções.' },
  { slug: 'beatriz-tomagnini', alt: 'Portfólio de Beatriz Tomagnini no computador e no celular.' },
]

export const coverFile = (slug: string, size: '' | '-900' = '') => files[`../assets/projects/${slug}${size}.webp`]
