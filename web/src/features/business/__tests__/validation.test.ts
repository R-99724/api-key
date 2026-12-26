/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import assert from 'node:assert/strict'

import { test } from 'vitest'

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
