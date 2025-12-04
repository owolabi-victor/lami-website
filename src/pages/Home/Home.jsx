import HeroSection from './HeroSection'
import CategoryCarousel from './CategoryCarousel'
import FeaturedProducts from './FeaturedProducts'
import NewProducts from './NewProducts'
import BestsellerProducts from './BestsellerProducts'

/**
 * Home page component
 */
function Home() {
  return (
    <div>
      <HeroSection />
      <CategoryCarousel />
      <FeaturedProducts />
      <NewProducts />
      <BestsellerProducts />
    </div>
  )
}

export default Home
