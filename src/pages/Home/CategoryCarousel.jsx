import { Link } from 'react-router-dom'
import { mockCategories } from '../../data/mockData'

/**
 * Modern Category Section - Clean grid layout with beautiful animations
 */
function CategoryCarousel() {
  // Category icons mapping
  const categoryIcons = {
    'Contact Lenses': '👁️',
    'Eyeglasses': '🕶️',
    'Hat': '🧢',
    "Lami's Faves": '⭐',
    'Shade Game': '😎',
    'Sunglasses': '🕶️',
  }

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="text-center mb-14">
        <h2 className="text-5xl font-extrabold text-gray-900 tracking-tight">
          Shop by Category
        </h2>
        <p className="text-lg text-gray-600 mt-3">
          Discover our wide range of eyewear collections
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6">
        {mockCategories.map((category, idx) => (
          <Link
            key={category.id}
            to={`/products?category=${category.slug}`}
            className="group p-10 rounded-3xl shadow-lg bg-white/80 backdrop-blur-lg border border-gray-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer flex flex-col items-center opacity-0"
            style={{
              animation: `fadeIn 0.8s ease forwards ${idx * 0.1}s`,
            }}
          >
            <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">
              {categoryIcons[category.name] || '👓'}
            </div>
            <h3 className="text-xl font-semibold text-gray-800">
              {category.name}
            </h3>
            <div className="mt-4 opacity-0 group-hover:opacity-100 transition-all duration-300 text-sm font-medium text-accent flex items-center gap-1">
              <span>Shop Now</span>
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default CategoryCarousel
