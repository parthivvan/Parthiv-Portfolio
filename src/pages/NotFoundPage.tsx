import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
export default function NotFoundPage(){return <main className="not-found"><Seo title="Page not found — Parthiv" description="The requested portfolio page was not found." /><span>404</span><h1>This route wandered off.</h1><p>The page you requested does not exist or may have moved.</p><Link className="button button--primary" to="/"><ArrowLeft size={16}/> Return home</Link></main>}