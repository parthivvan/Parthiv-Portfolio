import type { VercelRequest, VercelResponse } from '@vercel/node'
import { Resend } from 'resend'
import { z } from 'zod'

const schema = z.object({ name: z.string().trim().min(2).max(80), email: z.string().trim().email().max(160), subject: z.string().trim().min(3).max(120), message: z.string().trim().min(20).max(3000), website: z.string().max(0).optional().default('') })
const attempts = new Map<string, { count: number; reset: number }>()

function allowedOrigin(request: VercelRequest) {
  const origin = request.headers.origin
  const site = process.env.SITE_URL || process.env.VITE_SITE_URL
  return !origin || !site || origin === site || origin.startsWith('http://localhost:') || origin.startsWith('http://127.0.0.1:')
}

export default async function handler(request: VercelRequest, response: VercelResponse) {
  if (request.method !== 'POST') return response.status(405).json({ message: 'Method not allowed.' })
  if (!allowedOrigin(request)) return response.status(403).json({ message: 'Request origin is not allowed.' })
  const ip = String(request.headers['x-forwarded-for'] || request.socket.remoteAddress || 'unknown').split(',')[0]
  const now = Date.now(); const record = attempts.get(ip)
  if (record && record.reset > now && record.count >= 5) return response.status(429).json({ message: 'Please wait before sending another message.' })
  attempts.set(ip, !record || record.reset <= now ? { count: 1, reset: now + 60 * 60 * 1000 } : { ...record, count: record.count + 1 })
  const parsed = schema.safeParse(request.body)
  if (!parsed.success) return response.status(400).json({ message: 'Please check the form fields and try again.' })
  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_TO_EMAIL || !process.env.CONTACT_FROM_EMAIL) return response.status(503).json({ message: 'Email delivery is not configured yet. Please use the direct email link.' })
  const resend = new Resend(process.env.RESEND_API_KEY)
  const { name, email, subject, message } = parsed.data
  try {
    await resend.emails.send({ from: process.env.CONTACT_FROM_EMAIL, to: process.env.CONTACT_TO_EMAIL, replyTo: email, subject: `[Portfolio] ${subject}`, text: `Name: ${name}\nEmail: ${email}\n\n${message}` })
    response.status(200).json({ message: 'Message sent.' })
  } catch { response.status(502).json({ message: 'Email delivery failed. Please use the direct email link.' }) }
}