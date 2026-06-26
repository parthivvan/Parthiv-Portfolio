import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'

export function ContactForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setState('sending'); setMessage('')
    const form = event.currentTarget
    const payload = Object.fromEntries(new FormData(form).entries())
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const body = await response.json() as { message?: string }
      if (!response.ok) throw new Error(body.message || 'Unable to send your message.')
      setState('success'); setMessage('Thanks — your message has been sent.'); form.reset()
    } catch (error) { setState('error'); setMessage(error instanceof Error ? error.message : 'Unable to send your message.') }
  }
  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="form-grid">
        <label>Name<input name="name" placeholder=" " autoComplete="name" required minLength={2} maxLength={80} /></label>
        <label>Email<input name="email" placeholder=" " type="email" autoComplete="email" required maxLength={160} /></label>
      </div>
      <label>Subject<input name="subject" placeholder=" " required minLength={3} maxLength={120} /></label>
      <label>Message<textarea name="message" placeholder=" " required minLength={20} maxLength={3000} rows={6} /></label>
      <label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <div className="form-footer">
        <p>Your message is used only to respond to your inquiry.</p>
        <button className="button button--primary" disabled={state === 'sending'}>
          {state === 'sending' ? <Loader2 className="spin" size={17} /> : state === 'success' ? <CheckCircle2 size={17} /> : <Send size={17} />}
          {state === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </div>
      <p className={`form-status form-status--${state}`} aria-live="polite">{message}</p>
    </form>
  )
}
