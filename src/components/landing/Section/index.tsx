import Link from '@docusaurus/Link'
import Translate from '@docusaurus/Translate'
import { Icon } from '@iconify/react'
import type React from 'react'

interface SectionProps {
  title: string | JSX.Element
  icon?: string
  href?: string
  children: React.ReactNode
}

export function Section({ title, icon, href, children }: SectionProps) {
  return (
    <section className="landingSection group/section">
      <div className="landingSectionHeader">
        <h2 className="landingSectionTitle">
          {icon && <Icon icon={icon} />}
          {title}
        </h2>
        {href && (
          <Link
            href={href}
            className="landingSectionLink group/link"
          >
            <Translate id="homepage.lookMore">查看更多</Translate>
            <Icon icon="ri:arrow-right-s-line" className="transition group-hover/link:translate-x-1" />
          </Link>
        )}
      </div>
      {children}
    </section>
  )
}
