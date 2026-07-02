'use client'
import { useEffect, useRef, useState } from 'react'
import * as motion from 'motion/react-client'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Swiper as SwiperType } from 'swiper'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import { Button } from './animate-ui/components/buttons/button'
import EventCard from './event-card'
import { events } from '@/data/custom-data.json'

export default function FeaturedEvents() {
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

  return (
    <section className="py-16">
      <div className="container mx-auto">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, stiffness: 100, ease: 'easeOut' }}
              className="font-semibold text-2xl"
            >
              Featured Events
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, stiffness: 100, ease: 'easeOut' }}
              className="text-sm md:text-base leading-6.5"
            >
              Handpicked high-performance events you can&apos;t miss.
            </motion.p>
          </div>
          <div className="flex items-center gap-2">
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
          </div>
        </div>
        <Swiper
          modules={[Autoplay]}
          autoplay={
            isMobile ? { delay: 2500, disableOnInteraction: true } : false
          }
          spaceBetween={20}
          loop
          onBeforeInit={(swiper) => {
            swiperRef.current = swiper
          }}
          onSwiper={handleSwiperInit}
          onSlideChange={handleSlideChange}
          className="mt-10 pb-5"
        >
          {events.map((event, i) => (
            <SwiperSlide
              key={'event-' + event.id}
              className="md:basis-1/2 lg:basis-1/3 2xl:basis-1/4 mb-10 md:ml-1"
            >
              <EventCard
                {...event}
                index={i}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
