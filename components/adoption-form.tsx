'use client'

import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { pets } from '@/lib/pets'

export function AdoptionForm({ defaultPet = '' }: { defaultPet?: string }) {
  const [submitted, setSubmitted] = useState(false)
  const [pet, setPet] = useState(defaultPet)
  const [home, setHome] = useState('')

  if (submitted) {
    return (
      <div className="rounded-3xl border border-border/60 bg-card p-10 text-center shadow-sm">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CheckCircle2 className="h-9 w-9" />
        </span>
        <h2 className="mt-5 font-heading text-2xl font-bold text-foreground">
          Application received!
        </h2>
        <p className="mx-auto mt-3 max-w-md text-pretty text-muted-foreground">
          Thank you for opening your heart and home. Our adoption team will
          review your application and reach out within 2–3 business days.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-secondary/70"
        >
          Submit another application
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setSubmitted(true)
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }}
      className="rounded-3xl border border-border/60 bg-card p-6 shadow-sm sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="firstName">First name</Label>
          <Input id="firstName" required placeholder="Jane" className="h-11 rounded-xl" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="lastName">Last name</Label>
          <Input id="lastName" required placeholder="Doe" className="h-11 rounded-xl" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            required
            placeholder="jane@example.com"
            className="h-11 rounded-xl"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            type="tel"
            required
            placeholder="(555) 123-4567"
            className="h-11 rounded-xl"
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="pet">Pet you&apos;re interested in</Label>
          <Select value={pet} onValueChange={setPet}>
            <SelectTrigger id="pet" className="h-11 rounded-xl">
              <SelectValue placeholder="Select a pet" />
            </SelectTrigger>
            <SelectContent>
              {pets.map((p) => (
                <SelectItem key={p.id} value={p.id}>
                  {p.name} — {p.breed}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="home">Type of home</Label>
          <Select value={home} onValueChange={setHome}>
            <SelectTrigger id="home" className="h-11 rounded-xl">
              <SelectValue placeholder="Select home type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="house">House with yard</SelectItem>
              <SelectItem value="apartment">Apartment</SelectItem>
              <SelectItem value="condo">Condo / Townhouse</SelectItem>
              <SelectItem value="farm">Farm / Acreage</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-2">
        <Label htmlFor="experience">
          Tell us about your home and pet experience
        </Label>
        <Textarea
          id="experience"
          rows={5}
          placeholder="Do you have other pets? Children? A fenced yard? Share anything that helps us find the perfect match."
          className="rounded-xl"
        />
      </div>

      <label className="mt-5 flex items-start gap-3 text-sm text-muted-foreground">
        <input
          type="checkbox"
          required
          className="mt-1 h-4 w-4 rounded border-border accent-primary"
        />
        I understand the adoption process includes a brief interview and agree to
        provide a safe, loving home.
      </label>

      <button
        type="submit"
        className="mt-6 w-full rounded-full bg-primary px-8 py-4 text-base font-bold text-primary-foreground shadow-md transition-transform hover:scale-[1.01] sm:w-auto"
      >
        Submit Application
      </button>
    </form>
  )
}
