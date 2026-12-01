import type { Metadata } from 'next'
import './triveni.css'

export const metadata: Metadata = {
  title: 'Triveni — From AI-first study tools to teacher-led quizzes',
  description:
    'How Sunil Hanamshetty moved Triveni toward teacher-led tournaments, shortened the first-quiz path, and measured student and creator behaviour.',
  alternates: { canonical: '/case-studies/triveni' },
  openGraph: {
    title: 'Triveni — From AI-first study tools to teacher-led quizzes | Sunil Hanamshetty',
    description: 'A founder case study on product focus, teacher-led practice, and the evidence behind the decisions.',
    url: 'https://sunil-pm-portfolio.netlify.app/case-studies/triveni',
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
