import Link from 'next/link'
import { PawPrint, Mail, Phone, MapPin } from 'lucide-react'
import { Facebook, Instagram, Twitter } from '@/components/brand-icons'

const socials = [
  { href: '#', label: 'Facebook', icon: Facebook },
  { href: '#', label: 'Instagram', icon: Instagram },
  { href: '#', label: 'Twitter', icon: Twitter },
]

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border/60 bg-secondary/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-1">
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-bold text-foreground font-heading"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <PawPrint className="h-5 w-5" />
            </span>
            Paw Haven
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Helping loving families and wonderful pets find each other, one happy
            tail at a time.
          </p>
          <div className="mt-5 flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-card text-foreground shadow-sm transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <s.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-foreground">
            Explore
          </h3>
          <ul className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground">
            <li>
              <Link href="/pets" className="hover:text-foreground">
                Available Pets
              </Link>
            </li>
            <li>
              <Link href="/adopt" className="hover:text-foreground">
                Adoption Form
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-foreground">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-foreground">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-foreground">
            Get in Touch
          </h3>
          <ul className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary" />
              hello@pawhaven.org
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary" />
              (555) 123-4567
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 text-primary" />
              123 Maple Street, Portland, OR 97201
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-foreground">
            Visiting Hours
          </h3>
          <ul className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground">
            <li className="flex justify-between gap-4">
              <span>Mon – Fri</span>
              <span>9am – 6pm</span>
            </li>
            <li className="flex justify-between gap-4">
              <span>Saturday</span>
              <span>10am – 5pm</span>
            </li>
            <li className="flex justify-between gap-4">
              <span>Sunday</span>
              <span>12pm – 4pm</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/60">
        <p className="mx-auto max-w-6xl px-4 py-5 text-center text-xs text-muted-foreground sm:px-6">
          {'\u00A9'} {new Date().getFullYear()} Paw Haven. Made with love for
          pets and the people who adopt them.
        </p>
      </div>
    </footer>
  )
}
