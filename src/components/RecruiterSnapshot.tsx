import { Briefcase, Calendar, GraduationCap, Mail, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'
import { site } from '../data/site'

const facts = [
  { icon: Briefcase, label: 'Seeking', value: 'AI Engineering & Full-Stack internships' },
  { icon: Calendar, label: 'Available from', value: site.graduation },
  { icon: GraduationCap, label: 'Education', value: `${site.degree} · CGPA ${site.cgpa}` },
  { icon: MapPin, label: 'Location', value: `${site.location} · open to remote` },
]

export function RecruiterSnapshot() {
  return (
    <motion.aside
      className="recruiter-snapshot"
      aria-label="Quick facts for recruiters"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.65, duration: .5 }}
    >
      <div className="recruiter-snapshot__grid">
        {facts.map(({ icon: Icon, label, value }) => (
          <div className="recruiter-snapshot__item" key={label}>
            <Icon size={16} aria-hidden="true" />
            <div>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          </div>
        ))}
      </div>
      <a className="recruiter-snapshot__email" href={`mailto:${site.email}?subject=Opportunity%20—%20Parthiv%20Vanapalli`}>
        <Mail size={16} />
        {site.email}
      </a>
    </motion.aside>
  )
}
