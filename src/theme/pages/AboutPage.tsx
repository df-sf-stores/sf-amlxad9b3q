import type { ReactNode } from 'react'
import { Link, ThemeImage, useStorefront } from '@dripfunnel/storefront-core/theme'
import { dialable, Layout } from '../components/Layout'
import { Icon, WhatsAppIcon } from '../components/Icons'
import { Ornament } from '../components/Ornament'
import { usePrinciples } from '../components/principles'
import styles from '../styles/about.module.css'

const Principle = ({ title, body, children }: { title: string; body: string; children: ReactNode }) => (
  <li className={styles.principle}>
    <span className={styles.principleIcon} aria-hidden="true">
      <svg viewBox="0 0 24 24" focusable="false">
        {children}
      </svg>
    </span>
    <div className={styles.principleCopy}>
      <h3 className={styles.principleTitle}>{title}</h3>
      <p className={styles.principleBody}>{body}</p>
    </div>
  </li>
)

export const AboutPage = () => {
  const { store, t } = useStorefront()
  const brand = store.tagline ?? store.name
  const principles = usePrinciples()
  const address = store.address ? [store.address.street, store.address.city, store.address.region, store.address.postal].filter(Boolean).join(', ') : ''
  const whatsapp = store.social.find((s) => s.network === 'whatsapp')
  const details = address || store.contactPhone || store.contactEmail || whatsapp
  return (
    <Layout>
      <section className={styles.hero}>
        <p className={styles.heroEyebrow}>{t('pages.about.eyebrow')}</p>
        <h1 className={styles.heroTitle}>{t('pages.about.title', { store: store.name })}</h1>
        <Ornament className={styles.heroOrnament} />
        <p className={styles.heroLead}>{t('pages.about.lead', { store: store.name })}</p>
      </section>

      <section className={styles.story}>
        <div className={styles.logoCard}>
          <ThemeImage
            src="founder-sunder.webp"
            alt={t('pages.about.founder.imageAlt', { brand })}
            ratio={4 / 5}
            sizes="(min-width: 768px) 448px, 90vw"
            className={styles.founderPhoto}
          />
        </div>
        <div className={styles.storyCopy}>
          <p className={styles.eyebrow}>{t('pages.about.founder.eyebrow')}</p>
          <h2 className={styles.heading}>{t('pages.about.founder.name')}</h2>
          <p className={styles.role}>{t('pages.about.founder.role', { brand })}</p>
          <h3 className={styles.subheading}>{t('pages.about.founder.commitmentTitle')}</h3>
          <p className={styles.lead}>{t('pages.about.founder.commitment', { brand })}</p>
          <div className={styles.promiseNote}>
            <p className={styles.promiseNoteTitle}>{t('pages.about.founder.promiseTitle')}</p>
            <p className={styles.promiseNoteBody}>{t('pages.about.founder.promise')}</p>
          </div>
        </div>
      </section>

      <section className={styles.purpose}>
        <div className={styles.purposeCard}>
          <h2 className={styles.purposeTitle}>{t('pages.about.purpose.vision.title')}</h2>
          <p className={styles.body}>{t('pages.about.purpose.vision.body')}</p>
        </div>
        <div className={styles.purposeCard}>
          <h2 className={styles.purposeTitle}>{t('pages.about.purpose.mission.title')}</h2>
          <p className={styles.body}>{t('pages.about.purpose.mission.body')}</p>
        </div>
      </section>

      <section className={styles.promise}>
        <div className={styles.promiseHead}>
          <h2 className={styles.heading}>{t('pages.about.principles.title', { store: store.name.split(' ')[0] ?? store.name })}</h2>
          <p className={styles.body}>{t('pages.about.principles.body')}</p>
        </div>
        <ol className={styles.principles}>
          {principles.map((p) => (
            <Principle key={p.key} title={p.title} body={p.body}>
              {p.icon}
            </Principle>
          ))}
        </ol>
      </section>

      <section className={styles.mantra}>
        <div className={styles.mantraCard}>
          <p className={styles.heroEyebrow}>{t('pages.about.mantra.eyebrow')}</p>
          <h2 className={styles.mantraTitle}>{t('pages.about.mantra.title', { store: store.name })}</h2>
          <p className={styles.mantraQuote}>{t('pages.about.mantra.quote')}</p>
          <Ornament className={styles.heroOrnament} />
          <p className={styles.mantraLine}>{t('pages.about.mantra.line')}</p>
          <p className={styles.mantraSign}>
            <span className={styles.mantraName}>{t('pages.about.founder.name')}</span>
            {t('pages.about.founder.role', { brand })}
          </p>
        </div>
      </section>

      <section className={styles.visit}>
        <div className={details ? styles.visitCard : `${styles.visitCard} ${styles.visitCardSolo}`}>
          <div className={styles.visitPanel}>
            <h2 className={styles.visitTitle}>{t('pages.about.visit.title')}</h2>
            <div className={styles.qr}>
              <ThemeImage src="pureroot-qr.jpeg" alt={t('pages.about.visit.qrAlt', { brand })} ratio={1} sizes="240px" className={styles.qrImage} />
            </div>
            <p className={styles.visitLead}>{t('pages.about.visit.lead')}</p>
          </div>
          {details ? (
            <div className={styles.visitDetails}>
              <p className={styles.visitName}>{store.name}</p>
              <ul className={styles.contacts}>
                {address ? (
                  <li className={styles.contact}>
                    <span className={styles.contactIcon} aria-hidden="true">
                      <Icon name="pin" />
                    </span>
                    <span className={styles.contactAddress}>{address}</span>
                  </li>
                ) : null}
                {store.contactPhone ? (
                  <li className={styles.contact}>
                    <span className={styles.contactIcon} aria-hidden="true">
                      <Icon name="phone" />
                    </span>
                    <Link href={t('common.links.tel', { phone: dialable(store.contactPhone) })} className={styles.contactLink}>
                      {store.contactPhone}
                    </Link>
                  </li>
                ) : null}
                {store.contactEmail ? (
                  <li className={styles.contact}>
                    <span className={styles.contactIcon} aria-hidden="true">
                      <Icon name="mail" />
                    </span>
                    <Link href={t('common.links.mail', { email: store.contactEmail })} className={styles.contactLink}>
                      {store.contactEmail}
                    </Link>
                  </li>
                ) : null}
              </ul>
              {whatsapp ? (
                <Link href={whatsapp.url} className={styles.visitButton}>
                  <WhatsAppIcon className={styles.visitButtonIcon} />
                  {t('pages.about.visit.whatsapp')}
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

      <section className={styles.closing}>
        <p className={styles.closingText}>{t('pages.about.closing', { store: store.name })}</p>
      </section>
    </Layout>
  )
}
