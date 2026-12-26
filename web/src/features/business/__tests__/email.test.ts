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

import { BUSINESS_EMAIL } from '../constants'
import { createBusinessMailto, createInquiryBody } from '../lib/email'

test('email drafts target the configured address and encode user input as body text', () => {
  const subject = '合作 & 资源'
  const body = '模型 API\n&bcc=another@example.com\n用量 100%'
  const url = new URL(createBusinessMailto(subject, body))
  assert.equal(url.pathname, BUSINESS_EMAIL)
  assert.equal(url.searchParams.get('subject'), subject)
  assert.equal(url.searchParams.get('body'), body)
  assert.equal(url.searchParams.has('bcc'), false)
})

test('drafts include the selected cooperation label and omit empty optional fields', () => {
  const body = createInquiryBody(
    {
      cooperation: 'purchase',
      name: 'Lee',
      email: 'lee@example.com',
      description: 'API needs',
      company: '',
      contact: '',
    },
    {
      cooperation: 'Direction',
      name: 'Name',
      email: 'Email',
      description: 'Needs',
      company: 'Company',
      contact: 'Other contact',
    },
    'API procurement'
  )
  assert.match(body, /Direction: API procurement/)
  assert.match(body, /Email: lee@example.com/)
  assert.doesNotMatch(body, /Company:|Other contact:/)
})
