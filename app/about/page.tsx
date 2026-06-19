import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, PawPrint, Users, Home } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us | Paw Haven',
  description:
    'Learn about Paw Haven, our mission to rescue and rehome pets, and the team dedicated to finding every animal a loving family.',
}

const stats = [
  { icon: PawPrint, value: '4,200+', label: 'Pets rehomed' },
  { icon: Users, value: '3,800+', label: 'Happy families' },
  { icon: Heart, value: '12', label: 'Years of love' },
  { icon: Home, value: '150+', label: 'Foster homes' },
]

const values = [
  {
    title: 'Compassion first',
    text: 'Every animal that comes through our doors is treated with patience, kindness, and the medical care they deserve.',
  },
  {
    title: 'The right match',
    text: 'We take the time to understand both pets and people so every adoption becomes a lifelong friendship.',
  },
  {
    title: 'Community driven',
    text: 'Our volunteers, fosters, and donors are the heartbeat of Paw Haven. Together we make second chances possible.',
  },
]

export default function AboutPage() {
  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-secondary px-4 py-1.5 text-sm font-semibold text-secondary-foreground">
              Our Story
            </span>
            <h1 className="mt-4 font-heading text-4xl font-extrabold text-foreground text-balance sm:text-5xl">
              Every pet deserves a loving home
            </h1>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Paw Haven began in 2014 with a simple belief: no animal should be
              without a family. What started as a small foster network has grown
              into a thriving rescue community that has rehomed thousands of
              dogs, cats, and small animals.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              We rescue pets from difficult situations, nurse them back to
              health, and carefully match them with families who will cherish
              them. Our work doesn&apos;t stop at adoption — we support every
              family well after they bring their new friend home.
            </p>
            <Link
              href="/pets"
              className="mt-7 inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-base font-bold text-primary-foreground shadow-md transition-transform hover:scale-[1.02]"
            >
              Meet our pets
            </Link>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border/60 shadow-sm">
            <Image
              src="/pets/hero-dog-cat.png"
              alt="A volunteer hugging a rescued dog and cat"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-secondary/40 py-14">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-card text-primary shadow-sm">
                <s.icon className="h-7 w-7" />
              </span>
              <p className="mt-4 font-heading text-3xl font-extrabold text-foreground">
                {s.value}
              </p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="text-center">
          <h2 className="font-heading text-3xl font-bold text-foreground">
            What we stand for
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            The values that guide every rescue, every match, and every wagging
            tail.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {values.map((v) => (
            <div
              key={v.title}
              className="rounded-3xl border border-border/60 bg-card p-7 shadow-sm"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Heart className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-heading text-xl font-bold text-foreground">
                {v.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {v.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
