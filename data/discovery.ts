import { catalogServices } from './services'

export const discoveryOrigin = 'https://www.ag47.pt'
export const lisbonServicePath = '/desenvolvimento-web-lisboa'

// The service catalogue is the source of truth for active offers, prices and delivery estimates.
export function buildLlmsText() {
  const overview = [
    '# AG47 — Agência 47',
    '',
    '> Desenvolvimento de websites, landing pages, aplicações web, SaaS e software à medida para empresas em Lisboa e Portugal.',
    '',
    'A AG47 também oferece automação com IA, soluções digitais para restaurantes, criação de conteúdo, tráfego pago e digitalização de negócios.',
    'Os valores indicados são preços iniciais ou sujeitos a diagnóstico. O âmbito, materiais, acessos, preço final, IVA aplicável, licenças e prazo são confirmados na proposta. Não representam uma garantia de entrega ou orçamento definitivo.',
    '',
    '## Informações oficiais',
    '',
    '- [Website oficial](' + discoveryOrigin + '/): Agência 47.',
    '- [Desenvolvimento web em Lisboa](' + discoveryOrigin + lisbonServicePath + '): websites económicos, landing pages, aplicações web e sistemas internos.',
    '- [Catálogo de serviços](' + discoveryOrigin + '/servicos): serviços, ofertas e condições.',
    '- [Planos e preços](' + discoveryOrigin + '/servicos/planos): modalidades de setup e mensalidades.',
    '- [Contacto comercial](' + discoveryOrigin + '/servicos#contacto): pedir diagnóstico ou proposta.',
    '',
    '## Serviços e ofertas ativas',
    '',
  ]
  const sections = catalogServices.flatMap(service => [
    '- [' + service.cardTitle + '](' + discoveryOrigin + '/servicos/' + service.slug + '): ' + service.metaDescription,
    ...service.offers.filter(offer => offer.active).map(offer =>
      '  - ' + offer.title + ': ' + offer.priceLabel + '; prazo indicativo: ' + offer.deliveryLabel + '. ' + offer.shortDescription
    ),
    '',
  ])
  return [...overview, ...sections].join('\n').replace(/\n*$/, '\n')
}
