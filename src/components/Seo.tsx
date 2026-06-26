import { useEffect } from 'react'
import { site } from '../data/site'

export function Seo({ title, description, path = '/' }: { title: string; description: string; path?: string }) {
  useEffect(() => {
    document.title = title
    const set = (selector: string, value: string) => document.querySelector<HTMLMetaElement>(selector)?.setAttribute('content', value)
    set('meta[name="description"]', description)
    set('meta[property="og:title"]', title)
    set('meta[property="og:description"]', description)
    set('meta[property="og:url"]', `${site.url}${path === '/' ? '' : path}`)
    set('meta[property="og:image"]', site.ogImage)
  }, [title, description, path])
  return null
}