import assert from 'node:assert/strict'
import { test } from 'node:test'

import { businessSchema } from '../lib/schema'

const inquiry = {
  cooperation: 'supplier',
  name: ' 张先生 ',
  email: ' contact@example.com ',
  description: ' 可提供模型 API 资源 ',
  company: '',
  contact: '',
}

test('a complete inquiry trims input and accepts omitted company details', () => {
  const parsed = businessSchema.parse(inquiry)
  assert.equal(parsed.name, '张先生')
  assert.equal(parsed.email, 'contact@example.com')
  assert.equal(parsed.company, '')
})

test('blank required fields and invalid addresses cannot be submitted', () => {
  for (const invalid of [
    { ...inquiry, name: '   ' },
    { ...inquiry, email: 'not-an-email' },
    { ...inquiry, description: '   ' },
  ]) {
    assert.equal(businessSchema.safeParse(invalid).success, false)
  }
})

test('unknown directions and oversized descriptions cannot be submitted', () => {
  assert.equal(
    businessSchema.safeParse({ ...inquiry, cooperation: 'unknown' }).success,
    false
  )
  assert.equal(
    businessSchema.safeParse({ ...inquiry, description: 'a'.repeat(2001) })
      .success,
    false
  )
})
