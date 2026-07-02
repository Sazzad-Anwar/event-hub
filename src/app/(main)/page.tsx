import HeroSection from '@/components/hero'
import FeaturedEvents from '@/components/featured-events'
import EventCategories from '@/components/event-categories'
import UpcomingEvents from '@/components/upcoming-events'
import Subscription from '@/components/subscription'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <div className="bg-[#EFF4FF]/30">
      <HeroSection />
      <FeaturedEvents />
      <EventCategories />
      <UpcomingEvents />
      <Subscription />
      <Footer />
    </div>
  )
}
