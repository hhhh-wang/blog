import CodeBlock from '@theme/CodeBlock'
import Layout from '@theme/Layout'
import { memo } from 'react'

import { Friend, Friends } from '@site/data/friends'

import Link from '@docusaurus/Link'
import { motion } from 'framer-motion'
import styles from './styles.module.css'

const TITLE = '友链'
const DESCRIPTION = '良师益友如宝贵财富，彼此成就，方能走得更远。'
const ADD_FRIEND_URL = 'https://github.com/hhhh-wang/blog/edit/main/data/friends.tsx'
const SITE_INFO = `
title: '变量人生'
description: '无论前路如何，探索与学习是我不断进化的动力'
website: 'https://bianliangrensheng.cn'
avatar: 'https://bianliangrensheng.cn/img/logo.png'
`
const friends = Friends

function SiteInfo() {
  return (
    <div className={styles.siteInfo}>
      <CodeBlock language="yaml" title="本站信息" className={styles.codeBlock}>
        {SITE_INFO}
      </CodeBlock>
    </div>
  )
}

function FriendHeader() {
  return (
    <section className={styles.friendHeader}>
      <span className={styles.eyebrow}>PEOPLE I LEARN FROM</span>
      <h1>{TITLE}</h1>
      <p>{DESCRIPTION}</p>
      <a className={styles.applyButton} href={ADD_FRIEND_URL} target="_blank" rel="noreferrer">
        申请友链 <span>↗</span>
      </a>
    </section>
  )
}

const FriendCard = memo(({ friend }: { friend: Friend }) => (
  <li className={styles.friendCard}>
    <img
      // @ts-ignore
      src={typeof friend.avatar === 'string' ? friend.avatar : friend.avatar.src.src}
      alt={friend.title}
      className={styles.friendAvatar}
    />
    <div className={styles.friendCopy}>
      <div>
        <h4 className={styles.friendTitle}>
          <Link
            to={friend.website}
            target="_blank"
            rel="noreferrer"
            className={styles.friendLink}
          >
            {friend.title}
            <span>↗</span>
          </Link>
        </h4>
      </div>
      <p>{friend.description}</p>
    </div>
  </li>
))

function FriendCards() {
  return (
    <section className={styles.friendCardsSection}>
      <div className={styles.friendGridWrap}>
        <ul className={styles.friendGrid}>
          {friends.map(friend => (
            <FriendCard key={friend.avatar} friend={friend} />
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function FriendLink(): JSX.Element {
  return (
    <Layout title={TITLE} description={DESCRIPTION} wrapperClassName="bg-background">
      <motion.main className={styles.friendsPage}>
        <FriendHeader />
        <FriendCards />
        <motion.div className={styles.siteInfoPanel}>
          <SiteInfo />
        </motion.div>
      </motion.main>
    </Layout>
  )
}
