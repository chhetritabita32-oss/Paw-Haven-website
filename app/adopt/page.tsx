import type { Metadata } from 'next'
import { Heart, FileText, Home } from 'lucide-react'
import { AdoptionForm } from '@/components/adoption-form'
import { getPet } from '@/lib/pets'

export const metadata: Metadata = {
  title: 'Adoption Application | Paw Haven',
  description:
    'Ready to adopt? Fill out the Paw Haven adoption application and start your journey to bringing a new best friend home.',
}

const steps = [
  {
    icon: FileText,
    title: 'Apply',
    text: 'Fill out this quick application with a little about you and your home.',
  },
  {
    icon: Heart,
    title: 'Meet',
    text: 'We arrange a meet-and-greet so you and your new friend can connect.',
  },
  {
    icon: Home,
    title: 'Adopt',
    text: 'Finalize the adoption and welcome your companion to their forever home.',
  },
]

export default async function AdoptPage({
  searchParams,
}: {
  searchParams: Promise<{ pet?: string }>
}) {
  const { pet } = await searchParams
  const selected = pet && getPet(pet) ? pet : ''

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <header className="text-center">
        <h1 className="font-heading text-4xl font-extrabold text-foreground text-balance sm:text-5xl">
          Start Your Adoption Journey
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
          We are so excited to help you find your new best friend. Tell us a
          little about yourself and we&apos;ll be in touch soon.
        </p>
      </header>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {steps.map((s, i) => (
          <div
            key={s.title}
            className="rounded-3xl border border-border/60 bg-card p-6 text-center shadow-sm"
          >
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary">
              <s.icon className="h-6 w-6" />
            </span>
            <h3 className="mt-4 font-heading text-lg font-bold text-foreground">
              {i + 1}. {s.title}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <AdoptionForm defaultPet={selected} />
      </div>
    </div>
  )
}
