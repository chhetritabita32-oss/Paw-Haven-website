import Image from 'next/image'
import Link from 'next/link'
import { Mars, Venus, MapPin } from 'lucide-react'
import type { Pet } from '@/lib/pets'
import { Badge } from '@/components/ui/badge'

export function PetCard({ pet }: { pet: Pet }) {
  return (
    <Link
      href={`/pets/${pet.id}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-border/60 bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={pet.image || '/placeholder.svg'}
          alt={`${pet.name}, a ${pet.breed} available for adoption`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <Badge className="absolute left-3 top-3 rounded-full bg-background/90 text-foreground capitalize shadow-sm hover:bg-background/90">
          {pet.species}
        </Badge>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-heading text-xl font-bold text-foreground">
            {pet.name}
          </h3>
          <span
            className={
              'flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ' +
              (pet.gender === 'Male'
                ? 'bg-accent/40 text-accent-foreground'
                : 'bg-primary/15 text-primary')
            }
          >
            {pet.gender === 'Male' ? (
              <Mars className="h-3.5 w-3.5" />
            ) : (
              <Venus className="h-3.5 w-3.5" />
            )}
            {pet.gender}
          </span>
        </div>

        <p className="text-sm text-muted-foreground">{pet.breed}</p>

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-2 text-sm text-muted-foreground">
          <span>
            <span className="font-semibold text-foreground">Age:</span>{' '}
            {pet.age}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-primary" />
            {pet.location}
          </span>
        </div>
      </div>
    </Link>
  )
}
