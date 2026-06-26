import { ArrowUpRight, GitFork, RefreshCw, Star } from 'lucide-react'
import { useEffect, useState, type CSSProperties } from 'react'
import { fetchGitHubSnapshot } from '../lib/github'
import type { GitHubSnapshot } from '../types'

function RepoList({ title, repos }: { title: string; repos: GitHubSnapshot['pinned'] }) {
  return <div className="repo-column"><div className="repo-column-title"><h3>{title}</h3><span>{repos.length} repositories</span></div>{repos.map((repo) => <a className="repo-row" href={repo.url} target="_blank" rel="noreferrer" key={repo.name}><div><strong>{repo.name}</strong>{repo.description ? <p>{repo.description}</p> : <p>Open repository on GitHub</p>}</div><div className="repo-meta">{repo.language ? <span><i />{repo.language}</span> : null}<span><Star size={13} />{repo.stars}</span><span><GitFork size={13} />{repo.forks}</span><ArrowUpRight size={16} /></div></a>)}</div>
}

export function GitHubSection() {
  const [data, setData] = useState<GitHubSnapshot | null>(null)
  const [refreshKey, setRefreshKey] = useState(0)
  useEffect(() => { const controller = new AbortController(); fetchGitHubSnapshot(controller.signal).then(setData).catch(() => undefined); return () => controller.abort() }, [refreshKey])
  if (!data) return <div className="github-skeleton" role="status" aria-label="Loading GitHub data"><span /><span /><span /></div>
  const total = data.languages.reduce((sum, language) => sum + language.count, 0) || 1
  return <div className="github-panel"><div className="github-profile"><div><p className="mono-label">{data.source === 'live' ? 'Live from GitHub' : 'Cached profile snapshot'}</p><h3>@{data.profile.login}</h3><p>{data.profile.publicRepos} public repositories</p></div><div className="github-actions"><button className="text-button" onClick={() => setRefreshKey((key) => key + 1)}><RefreshCw size={15} /> Refresh</button><a className="button button--dark" href={data.profile.url} target="_blank" rel="noreferrer">View GitHub profile <ArrowUpRight size={16} /></a></div></div>
    <div className="language-block"><div className="language-bar" aria-label="Repository language distribution">{data.languages.map((language, index) => <span key={language.name} style={{ width: `${(language.count / total) * 100}%`, '--language-index': index } as CSSProperties} />)}</div><div className="language-legend">{data.languages.map((language, index) => <span key={language.name}><i style={{ '--language-index': index } as CSSProperties} />{language.name}</span>)}</div></div>
    <div className="repo-grid"><RepoList title="Pinned" repos={data.pinned} /><RepoList title="Latest" repos={data.latest} /></div>
  </div>
}