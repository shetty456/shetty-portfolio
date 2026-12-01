import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { marked } from 'marked'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ChevronDown } from 'lucide-react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import SqlCode from './SqlCode'

type CaseSection = { heading: string; body: string }

function readSource() {
  return matter(fs.readFileSync(path.join(process.cwd(), 'content/case-studies/triveni.md'), 'utf8')).content.trim()
}

function splitSections(markdown: string, level: '##' | '###') {
  const matches = [...markdown.matchAll(new RegExp(`^${level} (.+)$`, 'gm'))]
  return {
    intro: markdown.slice(0, matches[0]?.index ?? markdown.length).trim(),
    sections: matches.map((match, index) => ({
      heading: match[1],
      body: markdown.slice((match.index ?? 0) + match[0].length, matches[index + 1]?.index ?? markdown.length).trim(),
    })),
  }
}

function renderMarkdown(markdown: string) {
  return marked.parse(markdown, { async: false })
    .replace(/<table([^>]*)>/g, '<div class="triveni-table-scroll"><table$1>')
    .replace(/<\/table>/g, '</table></div>')
    .replace(/(<h1>[\s\S]*?)teacher-led/, '$1<span class="triveni-nowrap">teacher-led</span>')
    .replace('“Your content is good, but we would have done more of it if it came from our teachers.”', '<span class="triveni-student-quote">“Your content is good, but we would have done more of it if it came from our teachers.”</span>')
}

function Prose({ markdown, className = '' }: { markdown: string; className?: string }) {
  return <div className={`triveni-prose ${className}`} dangerouslySetInnerHTML={{ __html: renderMarkdown(markdown) }} />
}

function splitIntroTable(markdown: string) {
  const lines = markdown.split('\n')
  const start = lines.findIndex((line, index) => /^\|.*\|$/.test(line.trim()) && /^\|[\s:|-]+\|$/.test(lines[index + 1]?.trim() ?? ''))
  if (start < 0) throw new Error('Missing Triveni summary metrics')
  const cells = (line: string) => line.trim().slice(1, -1).split('|').map((cell) => cell.trim())
  return { before: lines.slice(0, start).join('\n').trim(), values: cells(lines[start]), labels: cells(lines[start + 2]) }
}

function Opening({ markdown }: { markdown: string }) {
  const { before, values, labels } = splitIntroTable(markdown)
  const paragraphs = before.split(/\n{2,}/)
  if (paragraphs.length < 3) throw new Error('Missing Triveni title, byline, or decision summary')
  return <header className="triveni-opening">
    <Prose markdown={paragraphs.slice(0, 2).join('\n\n')} className="triveni-intro" />
    <p className="triveni-deck">How I moved a study app from AI notes to teacher-led quizzes, and what the data showed.</p>
    <div className="triveni-metrics" aria-label="Case study summary metrics">
      {values.map((value, index) => <div key={value}><strong>{value}</strong><span>{labels[index]}</span></div>)}
    </div>
    <Prose markdown={paragraphs.slice(2).join('\n\n')} className="triveni-summary" />
  </header>
}

function Screenshot({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  const feed = src.endsWith('quiz-feed.png')
  return <figure className="triveni-screen">
    <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`View full screenshot: ${alt}`}>
      <Image src={src} alt={alt} width={feed ? 887 : 867} height={feed ? 1773 : 1814} sizes="(max-width: 700px) 75vw, 270px" />
    </a>
    <figcaption>{caption} <a href={src} target="_blank" rel="noopener noreferrer">View full screenshot</a></figcaption>
  </figure>
}

function SectionBody({ section }: { section: CaseSection }) {
  const match = section.body.match(/!\[([^\]]+)\]\((\/case-studies\/triveni\/(?:quiz-feed|tournament-page)\.png)\)\s*\n\s*\*([^*]+)\*/)
  if (!match || match.index === undefined) return <Prose markdown={section.body} />
  const before = section.body.slice(0, match.index).trim()
  const after = section.body.slice(match.index + match[0].length).trim()
  return <>
    <div className="triveni-media-row"><Prose markdown={before} /><Screenshot src={match[2]} alt={match[1]} caption={match[3].trim()} /></div>
    {after && <Prose markdown={after} />}
  </>
}

function NumberedSection({ section, index }: { section: CaseSection; index: number }) {
  const tone = index === 1 ? 'signal' : index === 2 ? 'decision' : index === 4 ? 'result' : index === 5 ? 'revenue' : ''
  return <section id={`section-${index + 1}`} className={`triveni-section ${tone ? `triveni-${tone}` : ''}`}>
    <h2>{section.heading}</h2>
    <SectionBody section={section} />
  </section>
}

function SqlAppendix({ section }: { section: CaseSection }) {
  const { intro, sections } = splitSections(section.body, '###')
  return <section id="appendix" className="triveni-section triveni-appendix">
    <h2>{section.heading}</h2>
    <Prose markdown={intro} />
    <div className="triveni-queries">
      {sections.map((query) => {
        const codeBlock = query.body.match(/```sql\n([\s\S]*?)\n```/)
        if (!codeBlock || codeBlock.index === undefined) throw new Error(`Missing SQL in ${query.heading}`)
        const before = query.body.slice(0, codeBlock.index).trim()
        const after = query.body.slice(codeBlock.index + codeBlock[0].length).trim()
        return <details key={query.heading} className="triveni-query group">
          <summary><span>{query.heading}</span><ChevronDown size={17} className="transition-transform group-open:rotate-180" /></summary>
          <div className="triveni-query-body"><Prose markdown={before} /><pre><SqlCode code={codeBlock[1]} /></pre>{after && <Prose markdown={after} />}</div>
        </details>
      })}
    </div>
  </section>
}

export default function TriveniCaseStudy() {
  const { intro, sections } = splitSections(readSource(), '##')
  if (sections.length !== 9) throw new Error('Triveni source should contain eight sections and an appendix')
  return <>
    <Header />
    <main className="triveni-page">
      <article className="triveni-document">
        <Link href="/#case-studies" className="triveni-back"><ArrowLeft size={15} /> Back to case studies</Link>
        <Opening markdown={intro} />
        {sections.slice(0, 8).map((section, index) => <NumberedSection key={section.heading} section={section} index={index} />)}
        <SqlAppendix section={sections[8]} />
        <Link href="/#case-studies" className="triveni-back triveni-end"><ArrowLeft size={15} /> Back to case studies</Link>
      </article>
    </main>
    <Footer />
  </>
}
