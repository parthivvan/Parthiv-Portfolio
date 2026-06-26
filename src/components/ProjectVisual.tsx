import { Activity, BookOpen, HeartPulse, Network, Search, ShieldCheck } from 'lucide-react'
import type { CSSProperties } from 'react'
import type { Project } from '../types'

const iconMap = { research: BookOpen, security: ShieldCheck, startup: Network, health: HeartPulse, civic: Search }

export function ProjectVisual({ project, large = false }: { project: Project; large?: boolean }) {
  const Icon = iconMap[project.visual]
  return <div className={`project-visual project-visual--${project.visual} ${large ? 'project-visual--large' : ''}`} style={{ '--project-accent': project.accent } as CSSProperties} aria-hidden="true">
    <div className="visual-window"><div className="visual-bar"><span /><span /><span /><b>{project.shortName.toLowerCase().replaceAll(' ', '-')}.app</b></div><div className="visual-body"><div className="visual-rail"><Icon size={22} /><i /><i /><i /><i /></div><div className="visual-main"><div className="visual-heading"><span>{project.category}</span><Activity size={17} /></div><div className="visual-lines"><i /><i /><i /></div><div className="visual-panels"><span /><span /><span /></div></div></div></div>
  </div>
}