'use client'

import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-border/60 bg-card p-10 text-center shadow-sm">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CheckCircle2 className="h-9 w-9" />
        </span>
        <h2 className="mt-5 font-heading text-2xl font-bold text-foreground">
          Message sent!
        </h2>
        <p className="mt-3 max-w-sm text-pretty text-muted-foreground">
          Thanks for reaching out. Our friendly team will get back to you as
          soon as possible.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setSubmitted(true)
      }}
      className="rounded-3xl border border-border/60 bg-card p-6 shadow-sm sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" required placeholder="Jane Doe" className="h-11 rounded-xl" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="cemail">Email</Label>
          <Input
            id="cemail"
            type="email"
            required
            placeholder="jane@example.com"
            className="h-11 rounded-xl"
          />
        </div>
      </div>
      <div className="mt-5 flex flex-col gap-2">
        <Label htmlFor="subject">Subject</Label>
        <Input
          id="subject"
          required
          placeholder="How can we help?"
          className="h-11 rounded-xl"
        />
      </div>
      <div className="mt-5 flex flex-col gap-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          required
          rows={5}
          placeholder="Write your message here..."
          className="rounded-xl"
        />
      </div>
      <button
        type="submit"
        className="mt-6 w-full rounded-full bg-primary px-8 py-4 text-base font-bold text-primary-foreground shadow-md transition-transform hover:scale-[1.01] sm:w-auto"
      >
        Send Message
      </button>
    </form>
  )
}
