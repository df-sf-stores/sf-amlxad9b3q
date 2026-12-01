'use client'

import { useEffect, useState } from 'react'
import { cx } from '../cx'
import { usePrinciples } from '../principles'
import styles from '../../styles/leadership.module.css'

const stepMs = 3500
const pad = (n: number) => String(n).padStart(2, '0')

/**
 * The owner's ten principles as a 5 × 2 grid of cards. A forest spotlight moves from card to card on its own;
 * pointing at a card spotlights it and holds it there until the pointer leaves the grid.
 */
export const PrinciplesGrid = () => {
  const principles = usePrinciples()
  const [active, setActive] = useState(0)
  const [held, setHeld] = useState(false)
  const count = principles.length

  useEffect(() => {
    if (held) return
    const id = setTimeout(() => setActive((i) => (i + 1) % count), stepMs)
    return () => clearTimeout(id)
  }, [active, held, count])

  return (
    <ol
      className={styles.grid}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') setHeld(false)
      }}
    >
      {principles.map((p, index) => (
        <li
          key={p.key}
          className={cx(styles.card, index === active && styles.cardOn)}
          onPointerEnter={(e) => {
            if (e.pointerType !== 'mouse') return
            setActive(index)
            setHeld(true)
          }}
        >
          <span className={styles.cardNo} aria-hidden="true">
            {pad(index + 1)}
          </span>
          <span className={styles.medal}>
            <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true" className={styles.medalIcon}>
              {p.icon}
            </svg>
          </span>
          <h3 className={styles.cardTitle}>{p.title}</h3>
          <span className={styles.rule} aria-hidden="true" />
          <p className={styles.cardBody}>{p.body}</p>
          {index === active && !held ? <span key={active} className={styles.timer} aria-hidden="true" /> : null}
        </li>
      ))}
    </ol>
  )
}
