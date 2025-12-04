import { Link } from 'react-router-dom'
import Button from '../../components/atoms/Button'

/**
 * About Us page component
 */
function About() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">About Us</h1>
        
        <div className="bg-white border rounded-lg p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">Welcome to lamistyles</h2>
            <p className="text-gray-600 leading-relaxed">
              We are your premier destination for stylish eyewear and accessories. At lamistyles, we believe
              that everyone deserves to express their unique style through quality eyewear that combines
              fashion, functionality, and affordability.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              Our mission is to provide our customers with a curated selection of premium eyewear,
              including eyeglasses, sunglasses, and accessories, all while delivering exceptional customer
              service and ensuring complete satisfaction.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">What We Offer</h2>
            <ul className="space-y-3 text-gray-600">
              <li>• Wide selection of stylish eyeglasses and sunglasses</li>
              <li>• Premium quality products at competitive prices</li>
              <li>• Expert fitting and adjustment services</li>
              <li>• Convenient online shopping with fast delivery</li>
              <li>• Excellent customer support</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Why Choose Us</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We're committed to helping you find the perfect pair of glasses that not only enhance your
              vision but also complement your personal style. Our team is dedicated to providing you with
              the best shopping experience possible.
            </p>
          </section>

          <div className="pt-6 border-t flex flex-col sm:flex-row gap-4">
            <Link to="/products">
              <Button>Shop Now</Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline">Contact Us</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About

