import * as motion from 'motion/react-client'
import {
  BriefcaseBusiness,
  Laptop,
  Music4,
  Palette,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react'

export default function EventCategories() {
  const categories = [
    {
      title: 'Music & Concerts',
      description: 'Live shows, DJ sets, and unforgettable nights.',
      icon: Music4,
    },
    {
      title: 'Arts & Culture',
      description: 'Exhibitions, galleries, and creative experiences.',
      icon: Palette,
    },
    {
      title: 'Tech & Innovation',
      description: 'Conferences, workshops, and product launches.',
      icon: Laptop,
    },
    {
      title: 'Food & Drink',
      description: 'Festivals, tastings, and culinary pop-ups.',
      icon: UtensilsCrossed,
    },
    {
      title: 'Networking',
      description: 'Community meetups and professional events.',
      icon: BriefcaseBusiness,
    },
    {
      title: 'Wellness',
      description: 'Yoga, meditation, and recharge-focused gatherings.',
      icon: Sparkles,
    },
  ]

  return (
    <section className="py-16 ">
      <div className="container mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.3, stiffness: 100, ease: 'easeOut' }}
          className="font-semibold text-2xl text-center"
        >
          Event Categories
        </motion.h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4 justify-center">
          {categories.map((category, index) => {
            const Icon = category.icon

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EFF4FF] text-[#4F46E5]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg text-center font-semibold text-slate-900">
                  {category.title}
                </h3>
                <p className="mt-2 text-center text-sm leading-6 text-slate-600">
                  {category.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
