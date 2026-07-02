import Image from 'next/image'
import { Badge } from './ui/badge'
import { Calendar, MapPin, Ticket } from 'lucide-react'
import { Button } from './animate-ui/components/buttons/button'
import * as motion from 'motion/react-client'

type EventCardProps = {
  title: string
  date: string
  time: string
  location: string
  price: string
  description: string
  imageUrl: string
  index: number
}

export default function EventCard({
  title,
  date,
  time,
  location,
  price,
  description,
  imageUrl,
  index,
}: EventCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.2,
        delay: 0.3 * index,
      }}
      className="rounded-xl bg-white shadow-md overflow-hidden group"
    >
      <div className="relative w-full h-64 overflow-hidden">
        <Image
          src={imageUrl}
          width={400}
          height={400}
          alt="Event Card"
          className="w-full h-full object-cover brightness- transition-transform duration-300 ease-in-out group-hover:scale-105"
          loading="eager"
        />
        <Badge
          variant="secondary"
          className="absolute top-4 left-4 bg-blue-500 text-white text-sm"
        >
          Live
        </Badge>
      </div>

      <div className="p-5">
        <span className="text-sm text-primary flex items-center gap-2 mb-2">
          {' '}
          <Calendar size={14} /> <span>{date}</span>
          <span className="size-1.5 bg-primary rounded-full inline-block" />
          <span>{time}</span>
        </span>
        <h3 className="text-lg max-h-14 h-14 line-clamp-2 font-bold">
          {title}
        </h3>
        <p className="text-gray-600 text-xs max-h-8 min-h-8 line-clamp-3">
          {description}
        </p>
        <p className="flex items-center mt-5 gap-2 text-sm">
          <MapPin size={15} /> <span> {location}</span>
        </p>

        <div className="mt-5 flex justify-between items-center border-t pt-4">
          <span className="text-lg font-semibold text-primary">{price}</span>

          <Button className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors duration-300">
            <Ticket size={12} /> Book Now
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
