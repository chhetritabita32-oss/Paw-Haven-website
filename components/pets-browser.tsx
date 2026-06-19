'use client'

import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { PetCard } from '@/components/pet-card'
import { pets, type PetCategory } from '@/lib/pets'

const categories: { value: PetCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All Pets' },
  { value: 'dogs', label: 'Dogs' },
  { value: 'cats', label: 'Cats' },
  { value: 'other', label: 'Other' },
]

export function PetsBrowser({
  initialCategory = 'all',
}: {
  initialCategory?: PetCategory | 'all'
}) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<PetCategory | 'all'>(initialCategory)
  const [gender, setGender] = useState<'all' | 'Male' | 'Female'>('all')
  const [sort, setSort] = useState<'name' | 'age'>('name')

  const results = useMemo(() => {
    return pets
      .filter((p) => (category === 'all' ? true : p.category === category))
      .filter((p) => (gender === 'all' ? true : p.gender === gender))
      .filter((p) => {
        const q = query.trim().toLowerCase()
        if (!q) return true
        return (
          p.name.toLowerCase().includes(q) ||
          p.breed.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q)
        )
      })
      .sort((a, b) =>
        sort === 'name'
          ? a.name.localeCompare(b.name)
          : a.ageMonths - b.ageMonths,
      )
  }, [query, category, gender, sort])

  return (
    <div>
      <div className="rounded-3xl border border-border/60 bg-card p-4 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, breed, or location"
              className="h-12 rounded-full border-border bg-background pl-12 text-base"
              aria-label="Search pets"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:flex">
            <Select
              value={category}
              onValueChange={(v) => setCategory(v as PetCategory | 'all')}
            >
              <SelectTrigger className="h-12 rounded-full" aria-label="Filter by category">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((c) => (
                  <SelectItem key={c.value} value={c.value}>
                    {c.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={gender}
              onValueChange={(v) => setGender(v as 'all' | 'Male' | 'Female')}
            >
              <SelectTrigger className="h-12 rounded-full" aria-label="Filter by gender">
                <SelectValue placeholder="Gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Any Gender</SelectItem>
                <SelectItem value="Male">Male</SelectItem>
                <SelectItem value="Female">Female</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sort} onValueChange={(v) => setSort(v as 'name' | 'age')}>
              <SelectTrigger className="h-12 rounded-full" aria-label="Sort pets">
                <SlidersHorizontal className="mr-1 h-4 w-4" />
                <SelectValue placeholder="Sort" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Sort: Name</SelectItem>
                <SelectItem value="age">Sort: Youngest</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        Showing <span className="font-semibold text-foreground">{results.length}</span>{' '}
        {results.length === 1 ? 'pet' : 'pets'}
      </p>

      {results.length > 0 ? (
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((pet) => (
            <PetCard key={pet.id} pet={pet} />
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-3xl border border-dashed border-border bg-card p-12 text-center">
          <p className="text-lg font-semibold text-foreground font-heading">
            No pets match your search
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Try adjusting your filters or clearing the search to see more friends.
          </p>
        </div>
      )}
    </div>
  )
}
