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
import { BUSINESS_EMAIL } from '../constants'
import type { BusinessInquiry } from '../types'

export function createBusinessMailto(subject: string, body: string): string {
  return `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/** Labels are supplied by the view so drafts follow the selected language. */
export function createInquiryBody(
  inquiry: BusinessInquiry,
  labels: Record<keyof BusinessInquiry, string>,
  cooperationLabel: string
): string {
  const values = { ...inquiry, cooperation: cooperationLabel }
  return (Object.keys(labels) as (keyof BusinessInquiry)[])
    .filter((key) => values[key])
    .map((key) => `${labels[key]}: ${values[key]}`)
    .join('\n\n')
}
