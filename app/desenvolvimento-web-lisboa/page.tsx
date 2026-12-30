import type { Metadata } from 'next'
import Link from 'next/link'
import { ServiceContactLink } from '@/components/ServiceContactLink'
import { servicesBySlug, type ServiceKey } from '@/data/services'
import { discoveryOrigin, lisbonServicePath } from '@/data/discovery'

const title = 'Criação de sites e software à medida em Lisboa | AG47'
const description = 'Websites profissionais, landing pages, aplicações web, SaaS e automação para negócios em Lisboa e em Portugal. Consulta ofertas, preços iniciais e prazos indicativos da Agência 47.'
const url = discoveryOrigin + lisbonServicePath

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', siteName: 'Agência 47', locale: 'pt_PT', images: ['/opengraph-image.png'] },
  twitter: { card: 'summary_large_image', title, description },
}

const groups: { slug: ServiceKey; title: string; lead: string }[] = [
  { slug: 'websites-landing-pages', title: 'Sites profissionais e landing pages', lead: 'Para profissionais, comércio local e empresas que precisam de apresentar os seus serviços e captar contactos com um orçamento definido.' },
  { slug: 'saas-webapps', title: 'Aplicações web e software à medida', lead: 'Para fundadores e equipas que precisam de um MVP, plataforma de gestão, dashboard ou sistema interno adaptado ao seu fluxo de trabalho.' },
  { slug: 'ia-automacao', title: 'Inteligência artificial e automação', lead: 'Para negócios que pretendem reduzir tarefas repetitivas e integrar ferramentas de acordo com os acessos disponíveis.' },
  { slug: 'solucoes-restaurantes', title: 'Soluções digitais para restaurantes', lead: 'Para restaurantes que pretendem melhorar a presença digital, menus e processos de atendimento.' },
]

export default function DesenvolvimentoWebLisboa() {
  return (
    <main className="min-h-screen bg-black text-white">
      <header className="border-b border-white/10">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5" aria-label="Navegação">
          <Link href="/" className="text-2xl font-black tracking-tighter">AG47</Link>
          <div className="flex flex-wrap gap-5 text-sm text-white/80">
            <Link href="/servicos">Serviços</Link>
            <Link href="/servicos/planos">Planos</Link>
            <ServiceContactLink service="Desenvolvimento web em Lisboa">Contacto</ServiceContactLink>
          </div>
        </nav>
      </header>
      <section className="mx-auto max-w-6xl px-6 pb-12 pt-16 sm:pt-24">
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-cyan-300">Agência 47 · Lisboa e Portugal</p>
        <h1 className="max-w-4xl text-4xl font-black tracking-tight sm:text-6xl">Criação de sites e software à medida em Lisboa</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/75">Desenvolvemos websites responsivos, landing pages, aplicações web, SaaS e sistemas de gestão para empresas. Começamos pelo objetivo do teu negócio e definimos o âmbito, o orçamento e o prazo antes de avançar.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <ServiceContactLink service="Desenvolvimento web em Lisboa" className="rounded-full bg-white px-6 py-3 font-bold text-black">Pedir orçamento</ServiceContactLink>
          <a href="#ofertas" className="rounded-full border border-white/25 px-6 py-3 font-semibold">Ver ofertas e prazos</a>
        </div>
      </section>

      <section id="ofertas" aria-label="Serviços e preços" className="mx-auto max-w-6xl space-y-12 px-6 py-8">
        {groups.map(group => {
          const service = servicesBySlug[group.slug]
          return (
            <section key={group.slug} className="border-t border-white/10 pt-9">
              <h2 className="text-2xl font-bold sm:text-3xl">{group.title}</h2>
              <p className="mt-3 max-w-3xl text-white/70">{group.lead}</p>
              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {service.offers.filter(offer => offer.active).map(offer => (
                  <article key={offer.id} className="flex min-w-0 flex-col rounded-2xl border border-white/15 bg-white/5 p-6">
                    <h3 className="text-xl font-bold">{offer.title}</h3>
                    <p className="mt-3 text-white/70">{offer.shortDescription}</p>
                    <p className="mt-5 text-2xl font-black text-cyan-300">{offer.priceLabel}</p>
                    <p className="mt-1 text-sm text-white/70">Prazo indicativo: {offer.deliveryLabel}</p>
                    <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-white/75">
                      {offer.included.map(item => <li key={item}>{item}</li>)}
                    </ul>
                    <ServiceContactLink service={service.cardTitle} offer={offer.title} className="mt-6 inline-block font-semibold underline underline-offset-4">Pedir proposta</ServiceContactLink>
                  </article>
                ))}
              </div>
              <Link href={'/servicos/' + group.slug} className="mt-5 inline-block text-cyan-300 underline underline-offset-4">Conhecer o serviço em detalhe</Link>
            </section>
          )
        })}
        <p className="rounded-2xl border border-white/10 p-5 text-sm leading-relaxed text-white/75">Os preços são valores iniciais ou sujeitos a diagnóstico. Os prazos dependem do âmbito validado, dos materiais e dos acessos necessários. IVA, licenças, manutenção e condições finais são explicitados na proposta.</p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <h2 className="text-3xl font-bold">Como escolher a solução certa?</h2>
        <dl className="mt-6 max-w-3xl space-y-6">
          <div><dt className="font-bold">Preciso de uma página simples e económica. Por onde começo?</dt><dd className="mt-2 text-white/75">Uma landing page é adequada quando tens uma oferta específica e um objetivo de contacto. Para apresentar vários serviços e informações, considera um website profissional.</dd></div>
          <div><dt className="font-bold">Preciso de lançar rapidamente. O que devo preparar?</dt><dd className="mt-2 text-white/75">Identidade visual, textos, imagens, contactos e acesso ao domínio, se aplicável. Os prazos indicados nas ofertas são confirmados com esses materiais e o âmbito acordado.</dd></div>
          <div><dt className="font-bold">Desenvolvem aplicações personalizadas?</dt><dd className="mt-2 text-white/75">Sim: aplicações web, SaaS, MVPs, dashboards e ferramentas de gestão. A proposta começa pelo processo de negócio, utilizadores, dados, permissões e integrações.</dd></div>
          <div><dt className="font-bold">Trabalham com negócios em Lisboa?</dt><dd className="mt-2 text-white/75">Sim. As soluções destinam-se a profissionais e empresas em Lisboa e noutras regiões de Portugal. O projeto é definido de acordo com as necessidades do cliente.</dd></div>
        </dl>
      </section>
      <footer className="border-t border-white/10 px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-6 text-sm text-white/75">
          <Link href="/">Agência 47</Link>
          <Link href="/servicos">Todos os serviços</Link>
          <Link href="/servicos/planos">Planos e preços</Link>
          <ServiceContactLink service="Desenvolvimento web em Lisboa" className="font-bold text-white">Falar com a AG47</ServiceContactLink>
        </div>
      </footer>
    </main>
  )
}
