import fs from 'node:fs/promises'
import path from 'node:path'

const projectRoot = process.cwd()
const outputPath = path.join(projectRoot, 'static', 'data', 'github-trending.json')
const apiUrl = 'https://api.github.com/search/repositories'
const apiVersion = '2026-03-10'
const windowDays = 7
const itemsPerCategory = 24

const categoryDefinitions = [
  {
    id: 'overall',
    label: '综合',
    description: '最近活跃并且已经获得关注的开源项目',
    query: minimumDate => `is:public archived:false pushed:>=${minimumDate} stars:>=100`,
  },
  {
    id: 'ai',
    label: 'AI',
    description: 'AI、LLM、Agent 和机器学习相关项目',
    query: minimumDate => `is:public archived:false topic:ai pushed:>=${minimumDate}`,
  },
  {
    id: 'frontend',
    label: '前端',
    description: '以 TypeScript 为主的前端和全栈项目',
    query: minimumDate => `is:public archived:false language:TypeScript pushed:>=${minimumDate} stars:>=20`,
  },
  {
    id: 'new',
    label: '新项目',
    description: '最近创建并开始获得关注的新仓库',
    query: minimumDate => `is:public archived:false created:>=${minimumDate} stars:>=10`,
  },
]

function formatDate(date) {
  return date.toISOString().slice(0, 10)
}

function daysSince(dateValue, now = Date.now()) {
  const timestamp = new Date(dateValue).getTime()
  if (!Number.isFinite(timestamp)) return windowDays * 2
  return Math.max(0, (now - timestamp) / 86_400_000)
}

function calculateScore(repository, now = Date.now()) {
  const activityScore = Math.max(0, 1 - daysSince(repository.pushed_at, now) / 30)
  const freshnessScore = Math.max(0, 1 - daysSince(repository.created_at, now) / 60)
  const popularityScore = Math.log10(repository.stargazers_count + 1)
  const forkScore = Math.log10(repository.forks_count + 1)

  return Number(
    (
      popularityScore * 0.5 +
      forkScore * 0.12 +
      activityScore * 0.28 +
      freshnessScore * 0.1
    ).toFixed(6),
  )
}

function normalizeRepository(repository, categoryId, now) {
  return {
    id: repository.id,
    fullName: repository.full_name,
    name: repository.name,
    owner: repository.owner?.login ?? repository.full_name.split('/')[0],
    description: repository.description ?? '暂无项目简介',
    htmlUrl: repository.html_url,
    avatarUrl: repository.owner?.avatar_url ?? '',
    language: repository.language,
    topics: repository.topics ?? [],
    stars: repository.stargazers_count,
    forks: repository.forks_count,
    openIssues: repository.open_issues_count,
    createdAt: repository.created_at,
    updatedAt: repository.updated_at,
    pushedAt: repository.pushed_at,
    score: calculateScore(repository, now),
    categoryId,
  }
}

function compareRepositories(left, right) {
  if (right.score !== left.score) return right.score - left.score
  if (right.stars !== left.stars) return right.stars - left.stars
  return new Date(right.pushedAt).getTime() - new Date(left.pushedAt).getTime()
}

async function readExistingData() {
  try {
    return JSON.parse(await fs.readFile(outputPath, 'utf8'))
  } catch {
    return null
  }
}

async function requestRepositories(query) {
  const parameters = new URLSearchParams({
    q: query,
    sort: 'stars',
    order: 'desc',
    per_page: String(itemsPerCategory),
  })
  const token = process.env.GITHUB_TOKEN
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'bianliang-blog-github-trending',
    'X-GitHub-Api-Version': apiVersion,
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const response = await fetch(`${apiUrl}?${parameters}`, { headers })
  if (!response.ok) {
    const message = await response.text()
    throw new Error(`GitHub Search API 请求失败 ${response.status}: ${message.slice(0, 300)}`)
  }

  return response.json()
}

function hasSameCategories(previous, next) {
  return JSON.stringify(previous?.categories ?? []) === JSON.stringify(next.categories)
}

async function main() {
  const now = Date.now()
  const minimumDate = formatDate(new Date(now - windowDays * 86_400_000))
  const categories = []

  for (const definition of categoryDefinitions) {
    const response = await requestRepositories(definition.query(minimumDate))
    const items = response.items
      .map(repository => normalizeRepository(repository, definition.id, now))
      .sort(compareRepositories)
      .map((repository, index) => ({ ...repository, rank: index + 1 }))

    categories.push({
      id: definition.id,
      label: definition.label,
      description: definition.description,
      items,
    })
  }

  const nextData = {
    schemaVersion: 1,
    generatedAt: new Date(now).toISOString(),
    windowDays,
    source: 'GitHub Search API',
    categories,
  }
  const previousData = await readExistingData()

  if (hasSameCategories(previousData, nextData)) {
    nextData.generatedAt = previousData.generatedAt
  }

  await fs.mkdir(path.dirname(outputPath), { recursive: true })
  await fs.writeFile(outputPath, `${JSON.stringify(nextData, null, 2)}\n`)
  console.log(`已生成 ${outputPath}`)
  console.log(`更新时间窗口：${minimumDate} 至今`)
  console.log(`分类数量：${categories.length}`)
  console.log(`项目数量：${categories.reduce((total, category) => total + category.items.length, 0)}`)
}

main().catch(error => {
  console.error(error)
  process.exitCode = 1
})
