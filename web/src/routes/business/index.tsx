import { createFileRoute } from '@tanstack/react-router'

import { Business } from '@/features/business'
import type { BusinessInquiry } from '@/features/business/types'
import { api } from '@/lib/api'

async function submitInquiry(inquiry: BusinessInquiry) {
  const { data } = await api.post('/api/business-inquiries', inquiry)
  if (!data.success) throw new Error(data.message)
}

export const Route = createFileRoute('/business/')({
  component: () => <Business submitInquiry={submitInquiry} />,
})
