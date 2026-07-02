'use client'

import { useEffect, useRef, useState } from 'react'
import { events } from '@/data/custom-data.json'
import * as motion from 'motion/react-client'
import Link from 'next/link'
import dayjs from 'dayjs'
import Image from 'next/image'
import { Badge } from './ui/badge'
import { Autoplay } from 'swiper/modules'
import { Button } from './animate-ui/components/buttons/button'
import { ChevronLeft, ChevronRight, Ticket } from 'lucide-react'
import type { Swiper as SwiperType } from 'swiper'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'

export default function UpcomingEvents() {
  const swiperRef = useRef<SwiperType | null>(null)
  const [isBeginning, setIsBeginning] = useState(true)
  const [isEnd, setIsEnd] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const updateViewport = () => {
      setIsMobile(window.innerWidth < 768)
    }

    updateViewport()
    window.addEventListener('resize', updateViewport)

    return () => window.removeEventListener('resize', updateViewport)
  }, [])

  const handleSwiperInit = (swiper: SwiperType) => {
    swiperRef.current = swiper
    setIsBeginning(swiper.isBeginning)
    setIsEnd(swiper.isEnd)
  }

  const handleSlideChange = (swiper: SwiperType) => {
    setIsBeginning(swiper.isBeginning)
    setIsEnd(swiper.isEnd)
  }

  const upcomingEvents = events.filter((event) =>
    dayjs().add(7, 'day').isBefore(dayjs(event.date)),
  )

  return (
    <section className="py-16">
      <div className="container mx-auto">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.3, stiffness: 100, ease: 'easeOut' }}
            className="font-semibold text-2xl"
          >
            Upcoming Events
          </motion.h2>

          <div className="flex items-center gap-3">
            <Link
              href="/events"
              className="text-primary font-semibold"
            >
              View All
            </Link>
            {/* <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => swiperRef.current?.slidePrev()}
                disabled={isBeginning}
                className="rounded-full border-slate-300 bg-white text-slate-700 shadow-sm hover:border-slate-400 hover:text-slate-900"
                aria-label="Previous events"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => swiperRef.current?.slideNext()}
                disabled={isEnd}
                className="rounded-full border-slate-300 bg-white text-slate-700 shadow-sm hover:border-slate-400 hover:text-slate-900"
                aria-label="Next events"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div> */}
          </div>
        </div>

        <Swiper
          modules={[Autoplay]}
          autoplay={
            isMobile ? { delay: 2500, disableOnInteraction: true } : false
          }
          spaceBetween={10}
          onBeforeInit={(swiper) => {
            swiperRef.current = swiper
          }}
          onSwiper={handleSwiperInit}
          onSlideChange={handleSlideChange}
          className="mt-10 pb-5"
        >
          {upcomingEvents.map((event, i) => (
            <SwiperSlide
              key={event.id}
              className="mb-10 md:ml-1 md:basis-1/2 xl:basis-1/3"
            >
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.3,
                  delay: 0.3 * i,
                  stiffness: 100,
                  ease: 'easeOut',
                }}
                className="group relative h-full overflow-hidden rounded-xl bg-white shadow-md"
              >
                <Image
                  width={400}
                  height={400}
                  src={event.imageUrl}
                  alt={event.title}
                  className="h-75 w-full object-cover"
                  loading="eager"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-black/70 p-6 transition-colors duration-300 ease-in-out group-hover:bg-black/50">
                  {event.isTopPick && (
                    <Badge
                      variant="default"
                      className="absolute top-5 mb-4 h-auto px-3 py-1.5 text-sm leading-3.5"
                    >
                      Top Pick
                    </Badge>
                  )}
                  <div className="absolute bottom-6 transition-all duration-300 ease-in-out group-hover:bottom-16">
                    <p className="mt-1 text-sm text-white">
                      {dayjs(event.date).format('MMMM D, YYYY')} at {event.time}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-white">
                      {event.title}
                    </h3>
                    <p className="text-sm text-white">{event.description}</p>
                  </div>

                  <Button className="absolute -bottom-40 w-40 transform transition-all duration-300 ease-in-out group-hover:bottom-5">
                    <Ticket /> <span>Get early access</span>
                  </Button>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
