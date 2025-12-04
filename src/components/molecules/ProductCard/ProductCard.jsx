import { useState } from 'react'
import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'
import Button from '../../atoms/Button'
import QuickPreview from '../QuickPreview'
import { formatPrice } from '../../../utils/formatters'

/**
 * ProductCard component - Displays product information with quick preview
 * @param {object} props - Component props
 */
function ProductCard({ product, onAddToCart }) {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

  const handleQuickView = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsPreviewOpen(true)
  }

  const handleAddToCartFromPreview = (productWithQuantity) => {
    onAddToCart && onAddToCart(productWithQuantity)
    setIsPreviewOpen(false)
  }

  return (
    <>
      <div className="product-card group relative">
        <Link to={`/products/${product.id}`}>
          <div className="aspect-[3/4] w-full overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 relative">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
              onError={(e) => {
                e.target.src = `https://via.placeholder.com/600x600/f5f5f5/999999?text=${encodeURIComponent(product.name)}`
              }}
            />
            {product.rating > 0 && (
              <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-semibold text-primary">
                ⭐ {product.rating}
              </div>
            )}
            {/* Quick Preview Button */}
            <button
              onClick={handleQuickView}
              className="absolute top-2 left-2 bg-white/90 hover:bg-white backdrop-blur-sm px-3 py-2 rounded-full text-xs font-semibold text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
              aria-label="Quick preview"
            >
              <svg
                className="w-4 h-4 inline mr-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
              Quick View
            </button>
          </div>
        </Link>
        <div className="p-5">
          <Link to={`/products/${product.id}`}>
            <h3 className="text-lg font-semibold text-primary mb-1 hover:text-accent transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2 min-h-[2.5rem]">
            {product.description}
          </p>
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
            <span className="text-xl font-bold text-primary">
              {formatPrice(product.price)}
            </span>
            <Button
              size="sm"
              onClick={(e) => {
                e.preventDefault()
                onAddToCart && onAddToCart(product)
              }}
              className="hover:scale-105"
            >
              Add to Cart
            </Button>
          </div>
        </div>
      </div>

      {/* Quick Preview Modal */}
      <QuickPreview
        product={product}
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        onAddToCart={handleAddToCartFromPreview}
      />
    </>
  )
}

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    description: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
  }).isRequired,
  onAddToCart: PropTypes.func,
}

export default ProductCard
