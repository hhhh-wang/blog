import Translate, { translate } from '@docusaurus/Translate'
import { Icon } from '@iconify/react'
import FullstackSvg from '@site/static/svg/undraw_web_developer.svg'
import AiDevelopmentSvg from '@site/static/svg/undraw_ai_development.svg'
import LifestyleSvg from '@site/static/svg/undraw_lifestyle.svg'

export type FeatureItem = {
  title: string | React.ReactNode
  description: string | React.ReactNode
  header: React.ReactNode
  icon?: React.ReactNode
}

const FEATURES: FeatureItem[] = [
  {
    title: translate({
      id: 'homepage.feature.fullstack',
      message: '全栈开发',
    }),
    description: (
      <Translate>
        不被语言和框架限制，能够从前端界面、后端服务、数据库到部署交付一体化推进。通过 Vibe Coding 快速拆解需求、验证方案和迭代产品，同时关注可维护性、性能、安全与用户体验。
      </Translate>
    ),
    header: <FullstackSvg className={'h-auto w-full'} height={150} role="img" />,
    icon: <Icon icon="mdi:layers-triple-outline" className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: translate({
      id: 'homepage.feature.ai',
      message: 'AI辅助开发',
    }),
    description: (
      <Translate>
        将大语言模型、AI Agent、RAG 和 Prompt Engineering 融入开发流程，用 AI 辅助完成需求分析、代码生成、重构、测试与文档编写，让想法更快落地为可用产品。
      </Translate>
    ),
    header: <AiDevelopmentSvg className={'h-auto w-full'} height={150} role="img" />,
    icon: <Icon icon="ri:sparkling-2-line" className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: translate({
      id: 'homepage.feature.lifestyle',
      message: '热爱生活',
    }),
    description: (
      <Translate>
        对技术充满热情，始终保持对新技术的好奇心，积极参与技术社区交流与分享，乐于学习新兴技术。除了编程，我也热衷于阅读和运动、坚信保持积极心态和创造性思维能帮助我在工作中不断突破。
      </Translate>
    ),
    header: <LifestyleSvg className={'h-auto w-full'} height={150} role="img" />,
    icon: <Icon icon="mdi:heart" className="h-4 w-4 text-neutral-500" />,
  },
]

export default FEATURES
