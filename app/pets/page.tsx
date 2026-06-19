import type { Metadata } from 'next'
import { PetsBrowser } from '@/components/pets-browser'
import type { PetCategory } from '@/lib/pets'

export const metadata: Metadata = {
  title: 'Available Pets | Paw Haven',
  description:
    'Browse adorable dogs, cats, and other pets available for adoption at Paw Haven. Search and filter to find your perfect match.',
}

export default async function PetsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const { category } = await searchParams
  const valid: (PetCategory | 'all')[] = ['dogs', 'cats', 'other', 'all']
  const initialCategory =
    category && valid.includes(category as PetCategory)
      ? (category as PetCategory)
      : 'all'

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <header className="mb-8 text-center">
        <h1 className="font-heading text-4xl font-extrabold text-foreground text-balance sm:text-5xl">
          Meet Our Adoptable Pets
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
          Every one of these friends is looking for a loving forever home. Use
          the search and filters to find the companion that fits your life.
        </p>
      </header>

      <PetsBrowser initialCategory={initialCategory} />
    </div>
  )
}
