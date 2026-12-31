import { type Variants, motion } from 'framer-motion'

import Translate from '@docusaurus/Translate'
import Link from '@docusaurus/Link'
import SocialLinks from '@site/src/components/SocialLinks'
import { Icon } from '@iconify/react'
import Typewriter from './Typewriter'
import styles from './styles.module.css'

const variants: Variants = {
  visible: i => ({
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      damping: 25,
      stiffness: 100,
      duration: 0.3,
      delay: i * 0.15,
    },
  }),
  hidden: { opacity: 0, y: 30 },
}

function Name() {
  return (
    <motion.div
      className={styles.hero_text}
      custom={1}
      initial="hidden"
      animate="visible"
      variants={variants}
      onMouseMove={e => {
        e.currentTarget.style.setProperty('--x', `${e.clientX}px`)
        e.currentTarget.style.setProperty('--y', `${e.clientY}px`)
      }}
    >
      <Translate id="homepage.hero.greet">你好! 我是</Translate>
      <span
        className={styles.name}
        onMouseMove={e => {
          const bounding = e.currentTarget.getBoundingClientRect()
          e.currentTarget.style.setProperty('--mouse-x', `${bounding.x}px`)
          e.currentTarget.style.setProperty('--mouse-y', `${bounding.y}px`)
        }}
      >
        <Translate id="homepage.hero.name">变量人生</Translate>
      </span>
      <span className="ml-1">👋</span>
    </motion.div>
  )
}

export default function Hero() {
  return (
    <motion.div className={styles.hero}>
      <div className={styles.heroGrid}>
        <div className={styles.intro}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            <span>FULL-STACK NOTES / 2020—NOW</span>
          </div>
          <Name />
          <motion.div
            custom={2}
            initial="hidden"
            animate="visible"
            variants={variants}
            className={styles.tagline}
          >
            <p className={styles.taglineParagraph}>
              一名全栈开发的老登，前端后端一把抓，bug报错两手接。我的博客主要记录我在技术与工具间的翻滚和挣扎，力求用最不费脑的方式，讲清楚最烧脑的内容。
            </p>
            <p className={styles.taglineParagraph}>
              当然，这里不仅有代码，还有全栈老登侠
              <span className={styles.taglineHighlight}>表面跌宕起伏、波澜壮阔实则一事无成的传奇人生</span>
              。
            </p>
            <p className={styles.taglineParagraph}>
              你可以把这当成是技术日记，也可以当成老登的人生反思录，反正我写得认真，你看得开心就行。
            </p>
          </motion.div>
          <motion.div custom={3} initial="hidden" animate="visible" variants={variants}>
            <Typewriter />
          </motion.div>
          <motion.div custom={4} initial="hidden" animate="visible" variants={variants}>
            <SocialLinks />
          </motion.div>
          <motion.div
            className={styles.heroActions}
            custom={5}
            initial="hidden"
            animate="visible"
            variants={variants}
          >
            <Link href="/blog" className={styles.primaryAction}>
              <Translate id="homepage.hero.readBlog">进入博客</Translate>
              <Icon icon="ri:arrow-right-up-line" />
            </Link>
            <Link href="/about" className={styles.secondaryAction}>
              <Translate id="hompage.hero.introduce">认识我</Translate>
            </Link>
          </motion.div>
        </div>

        <motion.div
          className={styles.heroVisual}
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.visualGlow} />
          <div className={styles.signalCard}>
            <div className={styles.signalTopbar}>
              <div className={styles.windowDots}>
                <span />
                <span />
                <span />
              </div>
              <span className={styles.signalLabel}>life.config</span>
              <Icon icon="ri:more-2-fill" />
            </div>
            <div className={styles.signalBody}>
              <div className={styles.signalKicker}>CURRENT_MODE</div>
              <div className={styles.signalTitle}>Keep shipping<br /><span>small, honest things.</span></div>
              <div className={styles.signalLine}>
                <span className={styles.signalLineDot} />
                <span>building useful tools</span>
                <strong>72%</strong>
              </div>
              <div className={styles.signalMeter}><span /></div>
              <div className={styles.signalStats}>
                <div><strong>05</strong><span>栏目</span></div>
                <div><strong>∞</strong><span>好奇心</span></div>
                <div><strong>01</strong><span>持续更新</span></div>
              </div>
            </div>
          </div>
          <div className={styles.floatingNote}>
            <Icon icon="ri:sparkling-2-line" />
            <div><span>today's note</span><strong>把复杂的事讲清楚</strong></div>
          </div>
          <div className={`${styles.orbit} ${styles.orbitOne}`} />
          <div className={`${styles.orbit} ${styles.orbitTwo}`} />
        </motion.div>
      </div>
      <div className={styles.scrollCue}><span />向下探索</div>
    </motion.div>
  )
}
