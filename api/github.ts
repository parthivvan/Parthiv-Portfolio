import type { VercelRequest, VercelResponse } from '@vercel/node'

const owner = 'parthivvan'
const pinnedFallback = ['ResearchAI-2.0', 'site-security-analyzer', 'STIVAN-14-05-26', 'Vaidya-AI', 'Vesta-Scheme-Finder', 'ResearchAI']

type RestRepo = { name: string; html_url: string; description: string | null; language: string | null; stargazers_count: number; forks_count: number; updated_at: string }
type Repo = { name: string; url: string; description: string | null; language: string | null; stars: number; forks: number; updatedAt: string }
const normalize = (repo: RestRepo): Repo => ({ name: repo.name, url: repo.html_url, description: repo.description, language: repo.language, stars: repo.stargazers_count, forks: repo.forks_count, updatedAt: repo.updated_at })

async function rest(path: string) {
  const response = await fetch(`https://api.github.com${path}`, { headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'parthiv-portfolio', ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}) } })
  if (!response.ok) throw new Error(`GitHub REST ${response.status}`)
  return response.json()
}

async function pinned(): Promise<Repo[]> {
  if (!process.env.GITHUB_TOKEN) {
    const repos = await Promise.all(pinnedFallback.map((name) => rest(`/repos/${owner}/${name}`) as Promise<RestRepo>))
    return repos.map(normalize)
  }
  const response = await fetch('https://api.github.com/graphql', { method: 'POST', headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, 'Content-Type': 'application/json', 'User-Agent': 'parthiv-portfolio' }, body: JSON.stringify({ query: `query { user(login: "${owner}") { pinnedItems(first: 6, types: REPOSITORY) { nodes { ... on Repository { name url description stargazerCount forkCount updatedAt primaryLanguage { name } } } } } }` }) })
  if (!response.ok) throw new Error(`GitHub GraphQL ${response.status}`)
  const body = await response.json() as { data?: { user?: { pinnedItems?: { nodes?: Array<{ name: string; url: string; description: string | null; stargazerCount: number; forkCount: number; updatedAt: string; primaryLanguage: { name: string } | null }> } } } }
  return (body.data?.user?.pinnedItems?.nodes ?? []).map((repo) => ({ name: repo.name, url: repo.url, description: repo.description, language: repo.primaryLanguage?.name ?? null, stars: repo.stargazerCount, forks: repo.forkCount, updatedAt: repo.updatedAt }))
}

export default async function handler(_request: VercelRequest, response: VercelResponse) {
  try {
    const [profile, repositories, pinnedRepos] = await Promise.all([rest(`/users/${owner}`), rest(`/users/${owner}/repos?per_page=100&sort=updated`), pinned()]) as [{ login: string; avatar_url: string; public_repos: number; html_url: string }, RestRepo[], Repo[]]
    const latest = repositories.slice(0, 6).map(normalize)
    const counts = new Map<string, number>()
    for (const repository of repositories) if (repository.language) counts.set(repository.language, (counts.get(repository.language) ?? 0) + 1)
    const languages = [...counts.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count).slice(0, 6)
    response.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=86400')
    response.status(200).json({ profile: { login: profile.login, avatarUrl: profile.avatar_url, publicRepos: profile.public_repos, url: profile.html_url }, pinned: pinnedRepos, latest, languages, fetchedAt: new Date().toISOString(), source: 'live' })
  } catch (error) {
    response.status(502).json({ message: 'GitHub data is temporarily unavailable.', detail: error instanceof Error ? error.message : 'Unknown error' })
  }
}