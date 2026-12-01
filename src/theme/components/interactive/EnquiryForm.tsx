'use client'

import { useState } from 'react'
import { Choices, Form, Link, PhoneField, TextField, useStorefront } from '@dripfunnel/storefront-core/theme'
import styles from '../../styles/contact.module.css'

type Topic = 'order' | 'bulk' | 'product' | 'help' | 'partner' | 'feedback'
type Extra = 'items' | 'business' | 'city' | 'product' | 'orderNo'

/** A code point as its UTF-8 bytes. */
const utf8 = (c: number): number[] =>
  c < 0x80 ? [c] : c < 0x800 ? [0xc0 | (c >> 6), 0x80 | (c & 63)] : c < 0x10000 ? [0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63)] : [0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63)]

/** Text made safe for a link's query, as encodeURIComponent would. */
const percent = (text: string) =>
  [...text].map((ch) => (/[A-Za-z0-9_.~-]/.test(ch) ? ch : utf8(ch.codePointAt(0) ?? 63).map((b) => `%${b.toString(16).toUpperCase().padStart(2, '0')}`).join(''))).join('')

/**
 * One enquiry form for every reason to write: the shopper picks a topic and the form asks for what that topic needs.
 * The store has no form endpoint, so the finished enquiry goes out as a WhatsApp message to the store's number.
 */
export const EnquiryForm = () => {
  const { store, locale, t } = useStorefront()
  const [topic, setTopic] = useState<Topic>('order')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [extra, setExtra] = useState<Partial<Record<Extra, string>>>({})
  const [message, setMessage] = useState('')
  const [tried, setTried] = useState(false)

  const topicName: Record<Topic, string> = {
    order: t('pages.contact.form.topics.order'),
    bulk: t('pages.contact.form.topics.bulk'),
    product: t('pages.contact.form.topics.product'),
    help: t('pages.contact.form.topics.help'),
    partner: t('pages.contact.form.topics.partner'),
    feedback: t('pages.contact.form.topics.feedback'),
  }
  const extraLabel: Record<Extra, string> = {
    items: t('pages.contact.form.fields.items'),
    business: t('pages.contact.form.fields.business'),
    city: t('pages.contact.form.fields.city'),
    product: t('pages.contact.form.fields.product'),
    orderNo: t('pages.contact.form.fields.orderNo'),
  }
  // What each topic asks for beyond name and number; the first is required.
  const asks: Record<Topic, Extra[]> = {
    order: ['items', 'city'],
    bulk: ['items', 'business', 'city'],
    product: ['product'],
    help: ['orderNo'],
    partner: ['business', 'city'],
    feedback: [],
  }
  const fields = asks[topic]
  const messageNeeded = fields.length === 0

  const required = t('pages.contact.form.required')
  const nameError = name.trim() ? null : required
  const phoneError = !phone.trim() ? required : phone.replace(/\D/g, '').length < 10 ? t('pages.contact.form.phoneInvalid') : null
  const emailError = email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? t('pages.contact.form.emailInvalid') : null
  const firstExtra = fields[0]
  const extraError = firstExtra && !(extra[firstExtra] ?? '').trim() ? required : null
  const messageError = messageNeeded && !message.trim() ? required : null
  const ready = !nameError && !phoneError && !emailError && !extraError && !messageError

  const line = (label: string, value: string | undefined) => (value?.trim() ? t('pages.contact.form.line', { label, value: value.trim() }) : null)
  const text = [
    t('pages.contact.form.greeting', { store: store.name, topic: topicName[topic] }),
    '',
    line(t('pages.contact.form.fields.name'), name),
    line(t('pages.contact.form.fields.phone'), phone),
    line(t('pages.contact.form.fields.email'), email),
    ...fields.map((f) => line(extraLabel[f], extra[f])),
    line(t('pages.contact.form.fields.message'), message),
  ]
    .filter((l) => l !== null)
    .join('\n')
  const to = (store.contactPhone ?? '').replace(/\D/g, '')
  const send = to ? t('pages.contact.form.whatsappUrl', { phone: to, text: percent(text) }) : null

  const show = (error: string | null) => (tried ? error : null)

  return (
    <Form onSubmit={() => setTried(true)} label={t('pages.contact.form.title')} className={styles.form}>
      <Choices
        legend={t('pages.contact.form.topicLegend')}
        value={topic}
        onChange={(v) => setTopic(v)}
        className={styles.topics}
        optionClassName={styles.topic}
        chosenClassName={`${styles.topic} ${styles.topicOn}`}
        options={(Object.keys(topicName) as Topic[]).map((v) => ({ value: v, content: <span className={styles.topicText}>{topicName[v]}</span> }))}
      />

      <div className={styles.grid}>
        <TextField label={t('pages.contact.form.fields.name')} value={name} onChange={setName} autoComplete="name" maxLength={80} error={show(nameError)} className={styles.field} />
        <PhoneField
          label={t('pages.contact.form.fields.phone')}
          codeLabel={t('shop.checkout.countryCode')}
          country={store.address?.country ?? 'IN'}
          locale={locale}
          value={phone}
          onChange={setPhone}
          error={show(phoneError)}
          className={styles.field}
          groupClassName={styles.phone}
        />
        <TextField
          label={t('pages.contact.form.fields.email')}
          note={t('pages.contact.form.optional')}
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={setEmail}
          maxLength={120}
          error={show(emailError)}
          className={styles.field}
        />
        {fields.map((f, i) => (
          <TextField
            key={f}
            label={extraLabel[f]}
            note={i === 0 ? undefined : t('pages.contact.form.optional')}
            value={extra[f] ?? ''}
            onChange={(v) => setExtra((e) => ({ ...e, [f]: v }))}
            maxLength={f === 'items' ? 300 : 120}
            error={i === 0 ? show(extraError) : null}
            className={styles.field}
          />
        ))}
        <TextField
          label={t('pages.contact.form.fields.message')}
          note={messageNeeded ? undefined : t('pages.contact.form.optional')}
          value={message}
          onChange={setMessage}
          maxLength={500}
          error={show(messageError)}
          className={`${styles.field} ${styles.wide}`}
        />
      </div>

      <div className={styles.actions}>
        {ready && send ? (
          <Link href={send} className={styles.send}>
            {t('pages.contact.form.send')}
          </Link>
        ) : (
          <button type="button" className={styles.send} onClick={() => setTried(true)}>
            {t('pages.contact.form.send')}
          </button>
        )}
        <p className={styles.fine}>{t('pages.contact.form.note')}</p>
      </div>
      {tried && !ready ? (
        <p className={styles.alert} role="alert">
          {t('pages.contact.form.fix')}
        </p>
      ) : null}
    </Form>
  )
}
