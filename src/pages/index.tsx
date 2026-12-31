import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import Layout from '@theme/Layout'
import BlogSection from '../components/landing/BlogSection'
import FeaturesSection from '../components/landing/FeaturesSection'
import Hero from '../components/landing/Hero'
import ProjectSection from '../components/landing/ProjectSection'
import TimelineSection from '../components/landing/TimelineSection'

export default function Home() {
  const {
    siteConfig: { customFields, tagline },
  } = useDocusaurusContext()
  const { description } = customFields as { description: string }

  return (
    <Layout title={tagline} description={description}>
      <main>
        <Hero />
        <div className="homeContent">
          <div className="homeContentInner">
            <FeaturesSection />
            <BlogSection />
            <ProjectSection />
            <TimelineSection />
          </div>
        </div>
      </main>
    </Layout>
  )
}
