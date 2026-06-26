import type { GitHubSnapshot } from '../types'

const repo = (name: string) => ({ name, url: `https://github.com/parthivvan/${name}`, description: null, language: null, stars: 0, forks: 0, updatedAt: '' })
const fallback: GitHubSnapshot = {
  profile: { login: 'parthivvan', avatarUrl: 'https://avatars.githubusercontent.com/u/179671436?v=4', publicRepos: 22, url: 'https://github.com/parthivvan' },
  pinned: ['ResearchAI-2.0', 'site-security-analyzer', 'STIVAN-14-05-26', 'Vaidya-AI', 'Vesta-Scheme-Finder', 'ResearchAI'].map(repo),
  latest: ['ResearchAI-2.0', 'site-security-analyzer', 'STIVAN-14-05-26', 'Vaidya-AI', 'Vesta-Scheme-Finder', 'AgentX'].map(repo),
  languages: [{ name: 'JavaScript', count: 1 }, { name: 'Python', count: 1 }, { name: 'Kotlin', count: 1 }, { name: 'Vue', count: 1 }],
  fetchedAt: '', source: 'fallback',
}

export async function fetchGitHubSnapshot(signal?: AbortSignal): Promise<GitHubSnapshot> {
  try {
    const response = await fetch('/api/github', { signal, headers: { Accept: 'application/json' } })
    if (!response.ok) throw new Error(`GitHub request failed: ${response.status}`)
    return await response.json() as GitHubSnapshot
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error
    return fallback
  }
}