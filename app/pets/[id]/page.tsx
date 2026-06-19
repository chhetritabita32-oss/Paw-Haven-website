import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  Mars,
  Venus,
  MapPin,
  Ruler,
  Cake,
  ShieldCheck,
  Check,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { pets, getPet } from '@/lib/pets'
import { PetCard } from '@/components/pet-card'

export function generateStaticParams() {
  return pets.map((p) => ({ id: p.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const pet = getPet(id)
  if (!pet) return { title: 'Pet Not Found | Paw Haven' }
  return {
    title: `${pet.name} | Paw Haven`,
    description: pet.description,
  }
}

export default async function PetDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const pet = getPet(id)
  if (!pet) notFound()

  const related = pets
    .filter((p) => p.category === pet.category && p.id !== pet.id)
    .slice(0, 3)

  const facts = [
    { icon: Cake, label: 'Age', value: pet.age },
    { icon: Ruler, label: 'Size', value: pet.size },
    {
      icon: pet.gender === 'Male' ? Mars : Venus,
      label: 'Gender',
      value: pet.gender,
    },
    { icon: MapPin, label: 'Location', value: pet.location },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link
        href="/pets"
        className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to all pets
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-3xl border border-border/60 bg-card shadow-sm">
          <Image
            src={pet.image || '/placeholder.svg'}
            alt={`${pet.name}, a ${pet.breed}`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>

        <div className="flex flex-col">
          <Badge className="w-fit rounded-full bg-accent/40 text-accent-foreground hover:bg-accent/40">
            {pet.species}
          </Badge>
          <h1 className="mt-3 font-heading text-4xl font-extrabold text-foreground sm:text-5xl">
            {pet.name}
          </h1>
          <p className="mt-1 text-lg text-muted-foreground">{pet.breed}</p>

          {pet.vaccinated && (
            <p className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
              <ShieldCheck className="h-4 w-4" />
              Vaccinated & health-checked
            </p>
          )}

          <div className="mt-6 grid grid-cols-2 gap-3">
            {facts.map((f) => (
              <div
                key={f.label}
                className="flex items-center gap-3 rounded-2xl border border-border/60 bg-card p-4"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-primary">
                  <f.icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs text-muted-foreground">
                    {f.label}
                  </span>
                  <span className="font-semibold text-foreground">
                    {f.value}
                  </span>
                </span>
              </div>
            ))}
          </div>

          <h2 className="mt-8 font-heading text-xl font-bold text-foreground">
            About {pet.name}
          </h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            {pet.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {pet.traits.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-sm font-medium text-secondary-foreground"
              >
                <Check className="h-3.5 w-3.5 text-primary" />
                {t}
              </span>
            ))}
          </div>

          <Link
            href={`/adopt?pet=${pet.id}`}
            className="mt-8 inline-flex h-13 items-center justify-center rounded-full bg-primary px-8 py-4 text-base font-bold text-primary-foreground shadow-md transition-transform hover:scale-[1.02]"
          >
            Adopt {pet.name}
          </Link>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-heading text-2xl font-bold text-foreground">
            More friends like {pet.name}
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <PetCard key={p.id} pet={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
