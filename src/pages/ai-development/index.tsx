import Link from '@docusaurus/Link'
import { Icon } from '@iconify/react'

import MyLayout from '@site/src/theme/MyLayout'
import styles from './styles.module.css'

const tracks = [
  {
    icon: 'ri:braces-line',
    label: 'START HERE',
    title: '模型接入',
    description: '从 API 请求、上下文管理到错误处理，把模型调用接进现有的前端应用。',
    href: '/blog/deepseek-api-integration-guide-docusaurus',
    linkLabel: '阅读 API 集成记录',
    tone: 'cyan',
  },
  {
    icon: 'ri:chat-smile-3-line',
    label: 'BUILD',
    title: 'AI 产品体验',
    description: '围绕对话流、状态反馈和可用性，搭建一个真正能被用户使用的智能功能。',
    href: '/blog/ai-customer-service-assistant',
    linkLabel: '查看智能客服案例',
    tone: 'violet',
  },
  {
    icon: 'ri:git-branch-line',
    label: 'WORKFLOW',
    title: 'Agent 工作流',
    description: '理解 Agent、Ask 和 Manual 等工作模式，让 AI 参与需求拆解、编码和复盘。',
    href: '/blog/cursor-agent-ask-manual-differences',
    linkLabel: '了解 Cursor 工作模式',
    tone: 'amber',
  },
  {
    icon: 'ri:rocket-line',
    label: 'NEXT',
    title: '工程化落地',
    description: '把提示词、评测、日志和部署纳入日常工程流程，逐步形成可维护的 AI 能力。',
    href: '/blog',
    linkLabel: '继续浏览博客',
    tone: 'green',
  },
]

const stack = ['React', 'TypeScript', 'DeepSeek API', 'Docusaurus', 'Prompt design', 'Observability']

export default function AIDevelopmentPage(): JSX.Element {
  return (
    <MyLayout title="AI 开发" description="变量人生的 AI 开发实践与工程化记录" maxWidth={1180}>
      <div className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>AI ENGINEERING / FIELD NOTES</span>
            <h1>把模型接进真实产品里</h1>
            <p>
              从 API 集成到交互设计，再到 Agent 工作流和部署运维，记录可复用的 AI 开发路径。
              每个主题都从实际代码和真实问题出发。
            </p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryAction} to="/blog/deepseek-api-integration-guide-docusaurus">
                从 API 集成开始
                <Icon icon="ri:arrow-right-line" />
              </Link>
              <Link className={styles.secondaryAction} to="/blog">
                浏览全部文章
              </Link>
            </div>
          </div>

          <div className={styles.signalCard} aria-label="AI 开发状态">
            <div className={styles.signalHeader}>
              <span className={styles.signalDot} />
              <span>AI BUILD STATUS</span>
              <span className={styles.signalLive}>LIVE</span>
            </div>
            <div className={styles.signalGrid}>
              <div>
                <strong>03</strong>
                <span>已整理主题</span>
              </div>
              <div>
                <strong>06</strong>
                <span>核心技术栈</span>
              </div>
              <div>
                <strong>01</strong>
                <span>可运行案例</span>
              </div>
            </div>
            <div className={styles.signalFooter}>
              <Icon icon="ri:sparkling-2-line" />
              <span>从能跑起来，到值得长期维护</span>
            </div>
          </div>
        </section>

        <section className={styles.trackSection}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.eyebrow}>THE BUILDING BLOCKS</span>
              <h2>四条可以直接上手的路径</h2>
            </div>
            <p>按产品开发的真实顺序排列，适合从一个小功能开始逐步扩展。</p>
          </div>
          <div className={styles.trackGrid}>
            {tracks.map(track => (
              <article key={track.title} className={`${styles.trackCard} ${styles[track.tone]}`}>
                <div className={styles.trackIcon}>
                  <Icon icon={track.icon} />
                </div>
                <span className={styles.trackLabel}>{track.label}</span>
                <h3>{track.title}</h3>
                <p>{track.description}</p>
                <Link to={track.href} className={styles.trackLink}>
                  {track.linkLabel}
                  <Icon icon="ri:arrow-up-right-line" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.labSection}>
          <div className={styles.labCopy}>
            <span className={styles.eyebrow}>FROM DEMO TO SYSTEM</span>
            <h2>AI 功能的价值，在于进入工作流</h2>
            <p>
              一个漂亮的对话框只是起点。真正值得沉淀的是输入输出约定、失败兜底、上下文边界和持续评测。
            </p>
            <div className={styles.stackList}>
              {stack.map(item => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
          <div className={styles.codePanel}>
            <div className={styles.codeTopbar}>
              <span />
              <span />
              <span />
              <em>ai-workflow.ts</em>
            </div>
            <pre>
              <code>{`const answer = await model.run({
  context: conversation,
  tools: enabledTools,
  onProgress: updateInterface,
})

return validateAndRender(answer)`}</code>
            </pre>
            <div className={styles.codeStatus}>
              <Icon icon="ri:check-line" />
              <span>structured output ready</span>
            </div>
          </div>
        </section>
      </div>
    </MyLayout>
  )
}
