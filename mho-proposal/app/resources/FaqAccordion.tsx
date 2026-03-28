'use client'

import { useState } from 'react'

const faqs = [
  {
    q: 'Do you accept insurance?',
    a: 'We are currently in-network with Blue Cross Blue Shield, Aetna, and UnitedHealthcare. For all other providers, we can provide a "superbill" for out-of-network reimbursement. We recommend checking your specific plan benefits for mental health coverage prior to your first appointment.',
  },
  {
    q: 'What are your session rates?',
    a: 'Initial comprehensive psychiatric evaluations (60-90 minutes) are $350. Follow-up medication management and brief psychotherapy sessions (25-30 minutes) are $175. We offer a sliding scale for those demonstrating financial hardship on a case-by-case basis.',
  },
  {
    q: 'Virtual vs. In-Person Care',
    a: 'We believe in the flexibility of modern care. Most medication management can be handled via our HIPAA-secure telehealth platform. However, for certain controlled substance prescriptions and initial evaluations, we may request an in-person visit at our sanctuary office to ensure clinical excellence.',
  },
  {
    q: 'How quickly can I be seen?',
    a: 'We typically have availability for new patient evaluations within 7-14 business days. Crisis appointments are prioritized and can often be accommodated within 24-48 hours for existing patients.',
  },
]

export default function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="space-y-4">
      {faqs.map((item, i) => (
        <div key={i} className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm">
          <button
            className="flex items-center justify-between w-full p-6 hover:bg-surface-container transition-colors"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span className="font-bold text-xl text-on-surface">{item.q}</span>
            <span
              className={`material-symbols-outlined text-primary transition-transform ${open === i ? 'rotate-180' : ''}`}
            >
              expand_more
            </span>
          </button>
          {open === i && (
            <div className="px-6 pb-6 text-on-surface-variant leading-relaxed text-base">
              {item.a}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
