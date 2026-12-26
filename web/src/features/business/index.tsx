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
import { zodResolver } from '@hookform/resolvers/zod'
import {
  ArrowRight,
  BriefcaseBusiness,
  Handshake,
  Layers3,
  Mail,
  ShoppingCart,
} from 'lucide-react'
import { useRef } from 'react'
import { useForm } from 'react-hook-form'

import { PublicLayout } from '@/components/layout/components/public-layout'
import { useTopNavLinks } from '@/hooks/use-top-nav-links'

import '@/styles/business.css'

import { InquiryForm } from './components/inquiry-form'
import { BUSINESS_EMAIL } from './constants'
import { useBusinessTranslation } from './i18n'
import { businessSchema } from './lib/schema'
import type { BusinessInquiry, BusinessProps, Cooperation } from './types'

const SERVICES = [
  {
    direction: 'purchase',
    icon: ShoppingCart,
    title: 'services.purchaseTitle',
    text: 'services.purchaseText',
  },
  {
    direction: 'supplier',
    icon: Layers3,
    title: 'services.supplierTitle',
    text: 'services.supplierText',
  },
  {
    direction: 'partnership',
    icon: Handshake,
    title: 'services.partnershipTitle',
    text: 'services.partnershipText',
  },
] as const

const BENEFITS = [
  { icon: Layers3, label: 'benefitResources' },
  { icon: BriefcaseBusiness, label: 'benefitPurchase' },
  { icon: Handshake, label: 'benefitFlexible' },
] as const

const STEPS = [
  { number: '1', title: 'process.firstTitle', text: 'process.firstText' },
  { number: '2', title: 'process.secondTitle', text: 'process.secondText' },
  { number: '3', title: 'process.thirdTitle', text: 'process.thirdText' },
] as const

export function Business(props: BusinessProps) {
  const { t } = useBusinessTranslation()
  const navLinks = useTopNavLinks().map((link) => {
    if (link.href === '/') return { ...link, title: t('home') }
    if (link.href === '/photo') return { ...link, title: t('creationCenter') }
    return link
  })
  const formCard = useRef<HTMLElement>(null)
  const form = useForm<BusinessInquiry>({
    resolver: zodResolver(businessSchema),
    defaultValues: {
      cooperation: 'supplier',
      name: '',
      email: '',
      description: '',
      company: '',
      contact: '',
    },
    mode: 'onTouched',
  })

  function chooseDirection(direction: Cooperation): void {
    form.setValue('cooperation', direction, { shouldDirty: true })
    formCard.current?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
      block: 'center',
    })
    requestAnimationFrame(() => form.setFocus('name', { shouldSelect: false }))
  }

  return (
    <PublicLayout
      showMainContainer={false}
      navLinks={navLinks}
      headerProps={{
        className: 'business-header',
        showAuthButtons: false,
        showLanguageSwitcher: false,
        showNotifications: false,
      }}
    >
      <main className='business-page'>
        <section className='business-hero' aria-labelledby='business-title'>
          <div className='business-ambient' aria-hidden='true'>
            <span />
            <span />
          </div>
          <div className='business-container business-hero-grid'>
            <div className='business-intro'>
              <div className='business-eyebrow'>
                <span>WebChannel</span>
                <span aria-hidden='true'>/</span>
                {t('eyebrow')}
              </div>
              <h1 id='business-title'>
                {t('titleFirst')}
                <br />
                <span>{t('titleSecond')}</span>
              </h1>
              <p className='business-intro-text'>{t('intro')}</p>
              <div className='business-benefits'>
                {BENEFITS.map((benefit) => (
                  <div key={benefit.label}>
                    <span className='business-icon-well'>
                      <benefit.icon aria-hidden='true' strokeWidth={1.5} />
                    </span>
                    <span>{t(benefit.label)}</span>
                  </div>
                ))}
              </div>
            </div>
            <section
              id='business-inquiry'
              ref={formCard}
              className='business-form-card'
              aria-label={t('form.title')}
            >
              <InquiryForm form={form} submitInquiry={props.submitInquiry} />
            </section>
          </div>
        </section>

        <section
          id='business-services'
          className='business-container business-services'
          aria-label={t('services.title')}
        >
          <div className='business-service-grid'>
            {SERVICES.map((service) => (
              <article className='business-service' key={service.direction}>
                <h3>
                  <button
                    type='button'
                    className='business-service-title'
                    onClick={() => chooseDirection(service.direction)}
                  >
                    <span className='business-icon-well'>
                      <service.icon aria-hidden='true' strokeWidth={1.6} />
                    </span>
                    {t(service.title)}
                  </button>
                </h3>
                <p>{t(service.text)}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className='business-container business-process'
          aria-labelledby='business-process-title'
        >
          <h2 id='business-process-title'>{t('process.title')}</h2>
          <ol>
            {STEPS.map((step, index) => (
              <li key={step.number}>
                <span className='business-step-number'>{step.number}</span>
                <div>
                  <h3>{t(step.title)}</h3>
                  <p>{t(step.text)}</p>
                </div>
                {index < STEPS.length - 1 && (
                  <ArrowRight
                    className='business-step-arrow'
                    size={18}
                    aria-hidden='true'
                  />
                )}
              </li>
            ))}
          </ol>
        </section>

        <footer className='business-container business-footer'>
          <Mail size={24} aria-hidden='true' />
          <span>{t('emailLabel')}</span>
          <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>
        </footer>
      </main>
    </PublicLayout>
  )
}
