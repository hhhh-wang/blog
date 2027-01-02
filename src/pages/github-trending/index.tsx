import Layout from '@theme/Layout'
import { Icon } from '@iconify/react'
import { useEffect, useMemo, useState } from 'react'

import styles from './styles.module.css'

type TrendingRepository = {
  id: number
  rank: number
  fullName: string
  name: string
  owner: string
  description: string
  htmlUrl: string
  avatarUrl: string
  language: string | null
  topics: string[]
  stars: number
  forks: number
  openIssues: number
  createdAt: string
  updatedAt: string
  pushedAt: string
  score: number
  categoryId: string
}

type TrendingCategory = {
  id: string
  label: string
  description: string
  items: TrendingRepository[]
}

type TrendingData = {
  schemaVersion: number
  generatedAt: string
  windowDays: number
  source: string
  categories: TrendingCategory[]
}

const FALLBACK_CATEGORIES: TrendingCategory[] = [
  { id: 'overall', label: '综合', description: '综合热度榜', items: [] },
  { id: 'ai', label: 'AI', description: 'AI、LLM、Agent 和机器学习相关项目', items: [] },
  { id: 'frontend', label: '前端', description: '以 TypeScript 为主的前端和全栈项目', items: [] },
  { id: 'new', label: '新项目', description: '最近创建并开始获得关注的新仓库', items: [] },
]

const numberFormatter = new Intl.NumberFormat('zh-CN', { notation: 'compact', maximumFractionDigits: 1 })

function formatNumber(value: number) {
  return numberFormatter.format(value)
}

function formatDate(dateValue: string) {
  const date = new Date(dateValue)
  if (Number.isNaN(date.getTime())) return '未知时间'
  return new Intl.DateTimeFormat('zh-CN', {
    month: 'short',
    day: 'numeric',
  }).format(date)
}

function formatGeneratedAt(dateValue: string) {
  const date = new Date(dateValue)
  if (Number.isNaN(date.getTime())) return '等待首次更新'
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

function RepositoryCard({ repository }: { repository: TrendingRepository }) {
  return (
    <article className={styles.repositoryCard}>
      <div className={styles.cardTopline}>
        <span className={styles.rank}>#{String(repository.rank).padStart(2, '0')}</span>
        <span className={styles.updatedAt}>更新于 {formatDate(repository.pushedAt)}</span>
      </div>

      <div className={styles.repositoryIdentity}>
        <img
          className={styles.ownerAvatar}
          src={repository.avatarUrl}
          alt={`${repository.owner} avatar`}
          loading="lazy"
        />
        <div className={styles.repositoryHeading}>
          <a href={repository.htmlUrl} target="_blank" rel="noreferrer" className={styles.repositoryName}>
            {repository.fullName}
            <Icon icon="ri:external-link-line" aria-hidden="true" />
          </a>
          <span className={styles.repositoryOwner}>{repository.owner}</span>
        </div>
      </div>

      <p className={styles.repositoryDescription}>{repository.description}</p>

      <div className={styles.topicList}>
        {repository.topics.slice(0, 3).map(topic => (
          <span key={topic} className={styles.topic}>
            {topic}
          </span>
        ))}
      </div>

      <div className={styles.repositoryStats}>
        <span>
          <Icon icon="ri:star-line" aria-hidden="true" />
          {formatNumber(repository.stars)}
        </span>
        <span>
          <Icon icon="ri:git-fork-line" aria-hidden="true" />
          {formatNumber(repository.forks)}
        </span>
        {repository.language && <span className={styles.language}>{repository.language}</span>}
      </div>
    </article>
  )
}

export default function GithubTrendingPage(): JSX.Element {
  const [data, setData] = useState<TrendingData | null>(null)
  const [activeCategory, setActiveCategory] = useState('overall')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    fetch('/data/github-trending.json')
      .then(response => {
        if (!response.ok) throw new Error('热榜数据暂时不可用')
        return response.json() as Promise<TrendingData>
      })
      .then(nextData => {
        if (!cancelled) setData(nextData)
      })
      .catch(() => {
        if (!cancelled) setError('热榜数据暂时不可用，请稍后刷新页面')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  const categories = data?.categories.length ? data.categories : FALLBACK_CATEGORIES
  const selectedCategory = useMemo(
    () => categories.find(category => category.id === activeCategory) ?? categories[0],
    [activeCategory, categories],
  )

  return (
    <Layout title="GitHub 热榜" description="变量人生 GitHub 开源项目热榜">
      <main className={styles.page}>
        <div className={styles.pageInner}>
          <header className={styles.header}>
            <div className={styles.eyebrow}>
              <span className={styles.liveDot} />
              GITHUB OPEN SOURCE RADAR
            </div>
            <h1>GitHub 热榜</h1>
            <p>
              从最近活跃的开源项目里，找到值得关注的工具、框架和新想法。
              数据由定时任务生成，访问页面时直接读取本站静态数据。
            </p>
            <div className={styles.headerMeta}>
              <span>
                <Icon icon="ri:time-line" aria-hidden="true" />
                {loading ? '正在读取数据' : `更新于 ${formatGeneratedAt(data?.generatedAt ?? '')}`}
              </span>
              <span>
                <Icon icon="ri:line-chart-line" aria-hidden="true" />
                {data?.windowDays ?? 7} 天活跃窗口
              </span>
            </div>
          </header>

          <nav className={styles.categoryTabs} aria-label="GitHub 热榜分类">
            {categories.map(category => (
              <button
                key={category.id}
                type="button"
                className={category.id === selectedCategory?.id ? styles.activeTab : styles.tab}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.label}
                <span>{category.items.length || '—'}</span>
              </button>
            ))}
          </nav>

          <section className={styles.listHeader}>
            <div>
              <h2>{selectedCategory?.label ?? '综合'}榜</h2>
              <p>{selectedCategory?.description}</p>
            </div>
            <span className={styles.sourceLabel}>
              <Icon icon="ri:github-line" aria-hidden="true" />
              GitHub Search API
            </span>
          </section>

          {error && <div className={styles.statusMessage}>{error}</div>}

          {!error && selectedCategory?.items.length === 0 && (
            <div className={styles.emptyState}>
              <Icon icon="ri:radar-line" aria-hidden="true" />
              <h2>{loading ? '正在整理开源项目' : '等待热榜首次更新'}</h2>
              <p>定时任务完成后，这里会展示最新的项目数据。</p>
            </div>
          )}

          {selectedCategory && selectedCategory.items.length > 0 && (
            <div className={styles.repositoryGrid}>
              {selectedCategory.items.map(repository => (
                <RepositoryCard key={`${selectedCategory.id}-${repository.id}`} repository={repository} />
              ))}
            </div>
          )}
        </div>
      </main>
    </Layout>
  )
}
