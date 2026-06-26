import { describe, expect, it } from 'vitest'
import { featuredProjects, getProject, projects } from './projects'

describe('project content', () => {
  it('contains six unique case studies', () => { expect(projects).toHaveLength(6); expect(new Set(projects.map((project) => project.slug)).size).toBe(6) })
  it('features five homepage projects', () => { expect(featuredProjects).toHaveLength(5); expect(featuredProjects.some((project) => project.slug === 'researchai')).toBe(false) })
  it('only exposes the verified live demo', () => { expect(projects.filter((project) => project.demoUrl).map((project) => project.slug)).toEqual(['site-security-analyzer']) })
  it('resolves each project route', () => { for (const project of projects) expect(getProject(project.slug)?.name).toBe(project.name) })
})