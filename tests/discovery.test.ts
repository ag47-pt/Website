import test from 'node:test'
import assert from 'node:assert/strict'
import { buildLlmsText, discoveryOrigin, lisbonServicePath } from '../data/discovery'
import { catalogServices } from '../data/services'

test('llms.txt uses the current public service catalogue', () => {
  const text = buildLlmsText()
  assert.match(text, /^# AG47 — Agência 47\n/)
  assert.ok(text.includes(discoveryOrigin + lisbonServicePath))
  assert.ok(text.includes('Lisboa e Portugal'))
  for (const service of catalogServices) {
    assert.ok(text.includes(discoveryOrigin + '/servicos/' + service.slug))
    for (const offer of service.offers.filter(o => o.active)) {
      assert.ok(text.includes(offer.title + ': ' + offer.priceLabel))
      assert.ok(text.includes('prazo indicativo: ' + offer.deliveryLabel))
    }
  }
  assert.ok(!text.includes('/admin'))
  assert.ok(!text.includes('/date'))
  assert.ok(!text.includes('/laura'))
})
