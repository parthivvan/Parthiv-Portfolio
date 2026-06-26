export type Project = {
  slug: string
  name: string
  shortName: string
  category: string
  summary: string
  overview: string
  problem: string
  solution: string
  solutionList: string[]
  techGroups: Array<{ group: string; technologies: string[] }>
  technologies: string[]
  features: string[]
  performance: string[]
  architecture: Array<{ step: string; description: string }>
  challenges: Array<{ challenge: string; solution: string }>
  achievements: string[]
  whyItsHard: string
  githubUrl: string
  demoUrl?: string
  attribution?: string
  featured?: boolean
  visual: 'research' | 'security' | 'startup' | 'health' | 'civic'
  accent: string
}

export type Repository = {
  name: string
  url: string
  description: string | null
  language: string | null
  stars: number
  forks: number
  updatedAt: string
}

export type GitHubSnapshot = {
  profile: { login: string; avatarUrl: string; publicRepos: number; url: string }
  pinned: Repository[]
  latest: Repository[]
  languages: Array<{ name: string; count: number }>
  fetchedAt: string
  source: 'live' | 'fallback'
}