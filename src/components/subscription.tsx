import { Button } from './animate-ui/components/buttons/button'
import { Input } from './ui/input'

export default function Subscription() {
  return (
    <section className="bg-[#4140D1]">
      <div className="container mx-auto">
        <div className="grid border-b py-10 md:py-32 border-white/20 grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2 className="font-semibold text-2xl md:text-3xl text-white">
              Never miss an event again.
            </h2>
            <p className="text-white text-sm md:text-base mt-3 lg:max-w-[80%]">
              Join 100,000+ subscribers getting the best curated experiences
              delivered directly to their inbox every Thursday.
            </p>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-2">
            <Input
              className="py-4 px-6 rounded-md border border-white/60 h-14.5 outline-0 focus-visible:outline-0 text-white placeholder:text-white/60 placeholder:text-base text-base w-full md:w-3/4"
              placeholder="Enter your email"
            />
            <Button className="bg-white text-primary py-2 px-4 rounded-md w-full md:w-1/4 h-14.5 text-base font-semibold hover:bg-white/90">
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
