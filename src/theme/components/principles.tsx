import type { ReactNode } from 'react'
import { useStorefront } from '@dripfunnel/storefront-core/theme'

export type Principle = { key: string; title: string; body: string; icon: ReactNode }

/** The owner's ten leadership principles, from the About page's content, each with its line icon (24px viewBox, stroked). */
export const usePrinciples = (): Principle[] => {
  const { t } = useStorefront()
  return [
    {
      key: 'quality',
      title: t('pages.about.principles.quality.title'),
      body: t('pages.about.principles.quality.body'),
      icon: (
        <>
          <circle cx="12" cy="9" r="6" />
          <path d="M8.5 13.9L7 22l5-3 5 3-1.5-8.1M12 6.5l.8 1.6 1.7.3-1.2 1.2.3 1.7-1.6-.8-1.6.8.3-1.7-1.2-1.2 1.7-.3z" />
        </>
      ),
    },
    {
      key: 'customer',
      title: t('pages.about.principles.customer.title'),
      body: t('pages.about.principles.customer.body'),
      icon: (
        <>
          <circle cx="9" cy="8" r="3.5" />
          <path d="M2.5 20a6.5 6.5 0 0113 0M16 4.5a3.5 3.5 0 010 7M18 14a6 6 0 013.5 6" />
        </>
      ),
    },
    {
      key: 'honesty',
      title: t('pages.about.principles.honesty.title'),
      body: t('pages.about.principles.honesty.body'),
      icon: <path d="M12 3v18M7 21h10M4 7h16M6 7l-3 7a3 3 0 006 0zM18 7l-3 7a3 3 0 006 0z" />,
    },
    {
      key: 'longTerm',
      title: t('pages.about.principles.longTerm.title'),
      body: t('pages.about.principles.longTerm.body'),
      icon: <path d="M12 22V11M12 11C12 6.5 8.5 3 4 3c0 4.5 3.5 8 8 8zM12 15c0-4 3-7 8-7 0 4-3 7-8 7z" />,
    },
    {
      key: 'innovation',
      title: t('pages.about.principles.innovation.title'),
      body: t('pages.about.principles.innovation.body'),
      icon: <path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z" />,
    },
    {
      key: 'teamwork',
      title: t('pages.about.principles.teamwork.title'),
      body: t('pages.about.principles.teamwork.body'),
      icon: (
        <>
          <circle cx="12" cy="6" r="2.5" />
          <circle cx="5" cy="9" r="2" />
          <circle cx="19" cy="9" r="2" />
          <path d="M7.5 20v-3a4.5 4.5 0 019 0v3M1.5 18v-1.5A3.5 3.5 0 015 13M22.5 18v-1.5A3.5 3.5 0 0019 13" />
        </>
      ),
    },
    {
      key: 'ownership',
      title: t('pages.about.principles.ownership.title'),
      body: t('pages.about.principles.ownership.body'),
      icon: (
        <>
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M8 12l3 3 5-6" />
        </>
      ),
    },
    {
      key: 'trust',
      title: t('pages.about.principles.trust.title'),
      body: t('pages.about.principles.trust.body'),
      icon: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5" />,
    },
    {
      key: 'sustainable',
      title: t('pages.about.principles.sustainable.title'),
      body: t('pages.about.principles.sustainable.body'),
      icon: <path d="M5 19C5 10 11 5 20 5c0 9-5 14-14 14M5 19l7-7M3 21l2-2" />,
    },
    {
      key: 'lead',
      title: t('pages.about.principles.lead.title'),
      body: t('pages.about.principles.lead.body'),
      icon: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />,
    },
  ]
}
