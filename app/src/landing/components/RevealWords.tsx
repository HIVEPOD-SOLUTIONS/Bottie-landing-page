import { motion } from 'framer-motion'
import { Fragment } from 'react'
import { ease } from '../motion'

const word = {
  hidden: { y: '115%', rotate: 7 },
  shown: { y: 0, rotate: 0, transition: { duration: 0.8, ease } },
}

/** Heading text that rises word by word from behind its own baseline, once, when it scrolls into view. */
export function RevealWords({ text }: { text: string }) {
  return (
    <motion.span className="block" initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.4 }} transition={{ staggerChildren: 0.05 }}>
      {text.split(' ').map((part, i) => (
        <Fragment key={i}>
          <span className="-mb-[0.18em] inline-block overflow-hidden pb-[0.18em] align-bottom">
            <motion.span className="inline-block origin-bottom-left" variants={word}>
              {part}
            </motion.span>
          </span>{' '}
        </Fragment>
      ))}
    </motion.span>
  )
}
