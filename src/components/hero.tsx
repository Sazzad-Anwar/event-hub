import * as motion from 'motion/react-client'
import AnimatedCounter from './animated-counter'

const stats = [
  { value: 50, suffix: 'k+', label: 'Events Organized', delay: 0 },
  { value: 120, label: 'Countries', delay: 0.1 },
  { value: 120, suffix: 'M+', label: 'Ticket Sold', delay: 0.2 },
  { value: 99, suffix: '%', label: 'Satisfaction', delay: 0.3 },
]

export default function HeroSection() {
  return (
    <section className="relative h-dvh min-h-dvh w-full overflow-hidden">
      <video
        src="/hero-video.mp4"
        autoPlay
        loop
        muted
        className="h-full w-full object-cover"
      />

      <div className="absolute inset-0 backdrop-blur-lg flex justify-center items-center">
        <div className="lg:max-w-222.5 container mx-auto">
          <motion.h1
            className="text-2xl text-center md:text-5xl font-bold text-white"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.3, stiffness: 100, ease: 'easeOut' }}
          >
            Discover Amazing <span className="text-primary/70">Events</span>{' '}
            Around You
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, stiffness: 100, ease: 'easeOut' }}
            className="text-sm md:text-lg text-white mt-8 text-center mx-auto lg:px-27"
          >
            From tech summits to hidden gallery openings, find the experiences
            that matter most. Join thousands of organizers creating world-class
            memories.
          </motion.p>

          <div className="mt-8 grid w-full grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: stat.delay,
                  stiffness: 100,
                  ease: 'easeOut',
                }}
                className="flex flex-col justify-center rounded-md border border-white/20 bg-white/10 py-10 backdrop-blur-3xl backdrop-brightness-50"
              >
                <h3 className="text-center text-xl md:text-3xl font-semibold text-white">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                  />
                </h3>
                <span className="text-center text-xs md:text-sm font-bold uppercase text-white">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
