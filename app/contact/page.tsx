import type { Metadata } from 'next'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'
import { ContactForm } from '@/components/contact-form'

export const metadata: Metadata = {
  title: 'Contact Us | Paw Haven',
  description:
    'Get in touch with Paw Haven. Visit our shelter, call, or send us a message — we would love to hear from you.',
}

const details = [
  { icon: Mail, label: 'Email', value: 'hello@pawhaven.org' },
  { icon: Phone, label: 'Phone', value: '(555) 123-4567' },
  {
    icon: MapPin,
    label: 'Address',
    value: '123 Maple Street, Portland, OR 97201',
  },
  { icon: Clock, label: 'Hours', value: 'Mon–Sat 9am–6pm, Sun 12pm–4pm' },
]

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <header className="text-center">
        <h1 className="font-heading text-4xl font-extrabold text-foreground text-balance sm:text-5xl">
          We&apos;d Love to Hear From You
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
          Questions about adoption, volunteering, or donating? Reach out and our
          team will be happy to help.
        </p>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="flex flex-col gap-4">
            {details.map((d) => (
              <div
                key={d.label}
                className="flex items-start gap-4 rounded-3xl border border-border/60 bg-card p-5 shadow-sm"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <d.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm text-muted-foreground">{d.label}</p>
                  <p className="font-semibold text-foreground">{d.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3">
          <ContactForm />
        </div>
      </div>
    </div>
  )
}
