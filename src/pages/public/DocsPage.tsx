import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, BookOpen } from 'lucide-react'
import { DOCS_BY_PATH, DOCS_NAV, type DocsPage as DocsPageType } from '../../data/docsContent'
import LandingFooter from '../../components/landing/LandingFooter'
import { cn } from '@/lib/utils'

function SectionBlock({ section }: { section: DocsPageType['sections'][number] }) {
  return (
    <article className="docs-section-card">
      <h2>{section.heading}</h2>
      {section.body ? <p>{section.body}</p> : null}
      {section.bullets && section.bullets.length > 0 ? (
        <ul>
          {section.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      ) : null}
      {section.subsections?.map((sub) => (
        <div key={sub.heading} className="docs-subsection">
          <h3>{sub.heading}</h3>
          {sub.body ? <p>{sub.body}</p> : null}
          {sub.bullets && sub.bullets.length > 0 ? (
            <ul>
              {sub.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          ) : null}
        </div>
      ))}
    </article>
  )
}

export default function DocsPage() {
  const { pathname } = useLocation()
  const page = DOCS_BY_PATH[pathname]

  if (!page) {
    return (
      <div className="docs-shell">
        <div className="docs-missing">
          <h1>Page not found</h1>
          <p>This documentation page is not available.</p>
          <Link className="button button-bright" to="/about">
            Browse About <ArrowRight size={16} />
          </Link>
        </div>
        <LandingFooter />
      </div>
    )
  }

  return (
    <div className="docs-shell">
      <div className="docs-layout">
        <aside className="docs-side-nav" aria-label="Documentation">
          <div className="docs-side-head">
            <BookOpen size={16} />
            <span>Arena Docs</span>
          </div>
          <nav>
            {DOCS_NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={cn('docs-side-link', pathname === item.to && 'active')}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <a
            className="docs-side-external"
            href="https://the-arena-1.gitbook.io/the-arena"
            target="_blank"
            rel="noreferrer"
          >
            Full GitBook <ArrowUpRight size={14} />
          </a>
        </aside>

        <div className="docs-main">
          <header className="docs-hero">
            <span className="section-kicker">{page.kicker}</span>
            <h1>{page.title}</h1>
            <p>{page.summary}</p>
            <div className="docs-hero-actions">
              <Link className="button button-bright button-small" to="/register">
                Join as Spartan <ArrowRight size={15} />
              </Link>
              <Link className="button button-quiet button-small" to="/getting-started">
                Getting started
              </Link>
              <a
                className="text-link"
                href={page.sourceUrl}
                target="_blank"
                rel="noreferrer"
              >
                Source on GitBook <ArrowUpRight size={14} />
              </a>
            </div>
          </header>

          <div className="docs-sections">
            {page.sections.map((section) => (
              <SectionBlock key={section.heading} section={section} />
            ))}
          </div>

          <div className="docs-pager">
            {DOCS_NAV.map((item, i) => {
              if (item.to !== pathname) return null
              const prev = DOCS_NAV[i - 1]
              const next = DOCS_NAV[i + 1]
              return (
                <div key={item.to} className="docs-pager-row">
                  {prev ? (
                    <Link to={prev.to} className="docs-pager-link">
                      ← {prev.label}
                    </Link>
                  ) : (
                    <span />
                  )}
                  {next ? (
                    <Link to={next.to} className="docs-pager-link docs-pager-next">
                      {next.label} →
                    </Link>
                  ) : (
                    <span />
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
      <LandingFooter />
    </div>
  )
}
