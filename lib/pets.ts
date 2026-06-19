export type PetCategory = 'dogs' | 'cats' | 'other'
export type PetGender = 'Male' | 'Female'

export interface Pet {
  id: string
  name: string
  category: PetCategory
  species: string
  breed: string
  age: string
  ageMonths: number
  gender: PetGender
  size: 'Small' | 'Medium' | 'Large'
  location: string
  image: string
  vaccinated: boolean
  description: string
  traits: string[]
}

export const pets: Pet[] = [
  {
    id: 'buddy',
    name: 'Buddy',
    category: 'dogs',
    species: 'Dog',
    breed: 'Golden Retriever',
    age: '2 years',
    ageMonths: 24,
    gender: 'Male',
    size: 'Large',
    location: 'Portland, OR',
    image: '/pets/buddy.png',
    vaccinated: true,
    description:
      "Buddy is a gentle, loving golden retriever who adores belly rubs and long walks in the park. He's great with children and other dogs, and he'll greet you with the happiest tail wag every single day.",
    traits: ['Friendly', 'Good with kids', 'House-trained', 'Loves walks'],
  },
  {
    id: 'luna',
    name: 'Luna',
    category: 'cats',
    species: 'Cat',
    breed: 'Gray Tabby',
    age: '8 months',
    ageMonths: 8,
    gender: 'Female',
    size: 'Small',
    location: 'Seattle, WA',
    image: '/pets/luna.png',
    vaccinated: true,
    description:
      'Luna is a curious and playful kitten with the softest gray coat. She loves chasing feather toys, napping in sunny spots, and curling up on your lap once she trusts you.',
    traits: ['Playful', 'Curious', 'Litter-trained', 'Affectionate'],
  },
  {
    id: 'clover',
    name: 'Clover',
    category: 'other',
    species: 'Rabbit',
    breed: 'Mini Lop',
    age: '1 year',
    ageMonths: 12,
    gender: 'Female',
    size: 'Small',
    location: 'Austin, TX',
    image: '/pets/clover.png',
    vaccinated: true,
    description:
      'Clover is a sweet, fluffy bunny who loves fresh greens and gentle pets. She is litter-trained and enjoys hopping around in a calm, cozy space.',
    traits: ['Gentle', 'Litter-trained', 'Quiet', 'Loves greens'],
  },
  {
    id: 'max',
    name: 'Max',
    category: 'dogs',
    species: 'Dog',
    breed: 'Beagle',
    age: '6 months',
    ageMonths: 6,
    gender: 'Male',
    size: 'Medium',
    location: 'Denver, CO',
    image: '/pets/max.png',
    vaccinated: true,
    description:
      'Max is an energetic beagle puppy with a nose for adventure. He is eager to learn, loves treats, and will be a loyal companion for an active family.',
    traits: ['Energetic', 'Smart', 'Playful', 'Loves treats'],
  },
  {
    id: 'milo',
    name: 'Milo',
    category: 'cats',
    species: 'Cat',
    breed: 'Orange Tabby',
    age: '3 years',
    ageMonths: 36,
    gender: 'Male',
    size: 'Medium',
    location: 'Chicago, IL',
    image: '/pets/milo.png',
    vaccinated: true,
    description:
      'Milo is a laid-back orange tabby who enjoys quiet afternoons and a good window view. He is the perfect calm companion for a relaxed home.',
    traits: ['Calm', 'Cuddly', 'Independent', 'Litter-trained'],
  },
  {
    id: 'kiwi',
    name: 'Kiwi',
    category: 'other',
    species: 'Bird',
    breed: 'Green Parrot',
    age: '2 years',
    ageMonths: 24,
    gender: 'Female',
    size: 'Small',
    location: 'Miami, FL',
    image: '/pets/kiwi.png',
    vaccinated: true,
    description:
      'Kiwi is a bright and chatty parrot who loves to whistle tunes and learn new words. She thrives on interaction and will bring color and song to your home.',
    traits: ['Talkative', 'Social', 'Colorful', 'Smart'],
  },
]

export const categories = [
  {
    id: 'dogs' as const,
    label: 'Dogs',
    description: 'Loyal companions ready for walks and cuddles.',
  },
  {
    id: 'cats' as const,
    label: 'Cats',
    description: 'Independent sweethearts looking for cozy laps.',
  },
  {
    id: 'other' as const,
    label: 'Other Pets',
    description: 'Rabbits, birds, and more small friends.',
  },
]

export function getPet(id: string): Pet | undefined {
  return pets.find((p) => p.id === id)
}

export const testimonials = [
  {
    name: 'Sarah & Daisy',
    location: 'Portland, OR',
    quote:
      'Adopting through Paw Haven was the easiest, warmest experience. Daisy has completely changed our lives — we cannot imagine our home without her.',
  },
  {
    name: 'James M.',
    location: 'Seattle, WA',
    quote:
      'The team genuinely cared about matching me with the right cat. Whiskers and I were a perfect fit from day one. Thank you, Paw Haven!',
  },
  {
    name: 'The Rivera Family',
    location: 'Austin, TX',
    quote:
      'From the application to bringing our bunny home, every step was thoughtful and kind. Our kids adore their new fluffy friend.',
  },
]
