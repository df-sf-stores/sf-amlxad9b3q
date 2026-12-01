import { Link, ThemeImage, useStorefront } from '@dripfunnel/storefront-core/theme'
import { addressLine, dialable, Layout } from '../components/Layout'
import { Icon, WhatsAppIcon } from '../components/Icons'
import { EnquiryForm } from '../components/interactive/EnquiryForm'
import styles from '../styles/contact.module.css'

export const ContactPage = () => {
  const { store, t } = useStorefront()
  const place = addressLine(store.address)
  const whatsapp = store.social.find((s) => s.network === 'whatsapp')?.url ?? t('common.float.url')
  const tel = store.contactPhone ? t('common.links.tel', { phone: dialable(store.contactPhone) }) : null

  return (
    <Layout>
      <header className={styles.hero}>
        <p className={styles.eyebrow}>{t('pages.contact.eyebrow')}</p>
        <h1 className={styles.title}>{t('pages.contact.title')}</h1>
        <p className={styles.lead}>{t('pages.contact.lead')}</p>
        <div className={styles.heroActions}>
          <Link href={whatsapp} className={styles.heroPrimary}>
            <WhatsAppIcon className={styles.btnIcon} />
            {t('pages.contact.chat')}
          </Link>
          {tel ? (
            <Link href={tel} className={styles.heroSecondary}>
              <Icon name="phone" className={styles.btnIcon} />
              {t('pages.contact.call')}
            </Link>
          ) : null}
        </div>
      </header>

      <section className={styles.cards} aria-label={t('pages.contact.cardsLabel')}>
        {store.contactPhone ? (
          <div className={styles.card}>
            <span className={styles.cardIcon} aria-hidden="true">
              <Icon name="phone" />
            </span>
            <p className={styles.cardTerm}>{t('pages.contact.phone')}</p>
            {tel ? (
              <Link href={tel} className={styles.cardValue}>
                {store.contactPhone}
              </Link>
            ) : null}
          </div>
        ) : null}
        {store.contactEmail ? (
          <div className={styles.card}>
            <span className={styles.cardIcon} aria-hidden="true">
              <Icon name="mail" />
            </span>
            <p className={styles.cardTerm}>{t('pages.contact.email')}</p>
            <p className={styles.cardValue}>{store.contactEmail}</p>
          </div>
        ) : null}
        {place ? (
          <div className={styles.card}>
            <span className={styles.cardIcon} aria-hidden="true">
              <Icon name="pin" />
            </span>
            <p className={styles.cardTerm}>{t('pages.contact.visit')}</p>
            <p className={styles.cardValue}>{place}</p>
          </div>
        ) : null}
      </section>

      <section className={styles.main}>
        <aside className={styles.scan}>
          <p className={styles.scanEyebrow}>{store.name}</p>
          <h2 className={styles.scanTitle}>{t('pages.about.visit.title')}</h2>
          <p className={styles.scanLead}>{t('pages.about.visit.lead')}</p>
          <div className={styles.qrFrame}>
            <span className={styles.corner} aria-hidden="true" />
            <div className={styles.qr}>
              <ThemeImage src="scan-to-order.png" alt={t('pages.about.visit.qrAlt', { brand: store.name })} ratio={1} sizes="240px" className={styles.qrImage} />
            </div>
          </div>
          <ol className={styles.steps}>
            <li className={styles.step}>
              <span className={styles.stepNo} aria-hidden="true"><Icon name="phone" /></span>
              {t('pages.contact.scan.one')}
            </li>
            <li className={styles.step}>
              <span className={styles.stepNo} aria-hidden="true"><Icon name="expand" /></span>
              {t('pages.contact.scan.two')}
            </li>
            <li className={styles.step}>
              <span className={styles.stepNo} aria-hidden="true"><WhatsAppIcon /></span>
              {t('pages.contact.scan.three')}
            </li>
          </ol>
          <Link href={whatsapp} className={styles.scanButton}>
            <WhatsAppIcon className={styles.btnIcon} />
            {t('pages.about.visit.whatsapp')}
          </Link>
        </aside>

        <div className={styles.enquiry}>
          <p className={styles.formEyebrow}>{t('pages.contact.form.eyebrow')}</p>
          <h2 className={styles.formTitle}>{t('pages.contact.form.title')}</h2>
          <p className={styles.formLead}>{t('pages.contact.form.lead')}</p>
          <EnquiryForm />
        </div>
      </section>
    </Layout>
  )
}
