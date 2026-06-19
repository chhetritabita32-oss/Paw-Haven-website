import Image from 'next/image'
import Link from 'next/link'
import {
  PawPrint,
  Heart,
  ShieldCheck,
  Home as HomeIcon,
  Dog,
  Cat,
  Rabbit,
  Quote,
  ArrowRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PetCard } from '@/components/pet-card'
import { pets, categories, testimonials } from '@/lib/pets'

const categoryIcons = {
  dogs: Dog,
  cats: Cat,
  other: Rabbit,
} as const

const stats = [
  { value: '2,400+', label: 'Pets adopted' },
  { value: '15 yrs', label: 'Caring for animals' },
  { value: '98%', label: 'Happy families' },
]

const steps = [
  {
    icon: PawPrint,
    title: 'Browse Pets',
    text: 'Explore our available dogs, cats, and other friends to find your match.',
  },
  {
    icon: Heart,
    title: 'Apply to Adopt',
    text: 'Fill out a simple adoption form and tell us about your home.',
  },
  {
    icon: HomeIcon,
    title: 'Welcome Home',
    text: 'Meet your new companion and start your happily ever after.',
  },
]

export default function HomePage() {
  const featured = pets.slice(0, 3)

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20">
          <div className="flex flex-col gap-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-sm font-semibold text-secondary-foreground">
              <PawPrint className="h-4 w-4 text-primary" />
              Adopt. Love. Repeat.
            </span>
            <h1 className="font-heading text-4xl font-bold leading-tight text-balance text-foreground sm:text-5xl lg:text-6xl">
              Find your new best friend at Paw Haven
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-muted-foreground text-pretty">
              Every pet deserves a loving home. Browse adorable dogs, cats, and
              other animals waiting to fill your life with joy and wagging
              tails.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                render={<Link href="/pets" />}
                size="lg"
                className="rounded-full"
              >
                Meet the Pets
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                render={<Link href="/adopt" />}
                size="lg"
                variant="outline"
                className="rounded-full bg-transparent"
              >
                Start Adoption
              </Button>
            </div>
            <div className="mt-2 flex flex-wrap gap-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="font-heading text-2xl font-bold text-foreground">
                    {s.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-square overflow-hidden rounded-[2.5rem] border border-border/60 shadow-xl">
              <Image
                src="/pets/hero-dog-cat.png"
                alt="A happy person hugging an adopted dog and cat"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-4 flex items-center gap-3 rounded-2xl border border-border/60 bg-card p-4 shadow-lg sm:-left-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/15 text-primary">
                <Heart className="h-6 w-6" />
              </span>
              <div>
                <div className="font-heading font-bold text-foreground">
                  Loving homes
                </div>
                <div className="text-sm text-muted-foreground">
                  for every paw
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-8 text-center">
          <h2 className="font-heading text-3xl font-bold text-foreground">
            Browse by Category
          </h2>
          <p className="mt-2 text-muted-foreground">
            Whatever companion you are dreaming of, we have a friend waiting.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          {categories.map((cat) => {
            const Icon = categoryIcons[cat.id]
            return (
              <Link
                key={cat.id}
                href={`/pets?category=${cat.id}`}
                className="group flex flex-col items-center gap-3 rounded-3xl border border-border/60 bg-card p-8 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-8 w-8" />
                </span>
                <h3 className="font-heading text-xl font-bold text-foreground">
                  {cat.label}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {cat.description}
                </p>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Featured pets */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-heading text-3xl font-bold text-foreground">
              Featured Pets
            </h2>
            <p className="mt-2 text-muted-foreground">
              Say hello to a few friends hoping to meet you.
            </p>
          </div>
          <Button
            render={<Link href="/pets" />}
            variant="outline"
            className="rounded-full bg-transparent"
          >
            View all pets
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((pet) => (
            <PetCard key={pet.id} pet={pet} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-secondary/40 py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="font-heading text-3xl font-bold text-foreground">
              How Adoption Works
            </h2>
            <p className="mt-2 text-muted-foreground">
              Bringing home a new companion is simple in three friendly steps.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((step, i) => (
              <div
                key={step.title}
                className="relative rounded-3xl border border-border/60 bg-card p-7 shadow-sm"
              >
                <span className="absolute right-6 top-6 font-heading text-4xl font-bold text-secondary">
                  {i + 1}
                </span>
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                  <step.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-5 font-heading text-xl font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="font-heading text-3xl font-bold text-foreground">
            Happy Tails
          </h2>
          <p className="mt-2 text-muted-foreground">
            Stories from families who found their perfect match.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col gap-4 rounded-3xl border border-border/60 bg-card p-7 shadow-sm"
            >
              <Quote className="h-8 w-8 text-primary" />
              <blockquote className="flex-1 text-sm leading-relaxed text-foreground">
                {t.quote}
              </blockquote>
              <figcaption className="flex items-center gap-3 border-t border-border/60 pt-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary font-heading font-bold text-primary">
                  {t.name.charAt(0)}
                </span>
                <div>
                  <div className="font-heading font-bold text-foreground">
                    {t.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {t.location}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-4 sm:px-6">
        <div className="flex flex-col items-center gap-6 rounded-[2.5rem] bg-primary px-6 py-14 text-center text-primary-foreground">
          <ShieldCheck className="h-12 w-12" />
          <h2 className="font-heading text-3xl font-bold text-balance sm:text-4xl">
            Ready to change a life today?
          </h2>
          <p className="max-w-xl text-primary-foreground/90 text-pretty">
            Open your heart and home to a pet in need. Our friendly team is here
            to guide you through every step of the adoption journey.
          </p>
          <Button
            render={<Link href="/adopt" />}
            size="lg"
            variant="secondary"
            className="rounded-full"
          >
            Begin Your Adoption
          </Button>
        </div>
      </section>
    </>
  )
}
