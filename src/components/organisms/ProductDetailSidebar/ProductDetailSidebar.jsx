import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'
import { formatPrice } from '../../../utils/formatters'

/**
 * Product Detail Sidebar - Related products and important features
 */
function ProductDetailSidebar({ product, relatedProducts = [] }) {
  return (
    <aside className="w-full lg:w-80 space-y-6">
      {/* Quick Info Card */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-bold mb-4">Quick Info</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-sm text-gray-700">
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm text-gray-700">Fast Shipping Available</span>
          </div>
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span className="text-sm text-gray-700">Secure Payment</span>
          </div>
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span className="text-sm text-gray-700">30-Day Returns</span>
          </div>
        </div>
      </div>

      {/* Shipping Info */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-bold mb-4">Shipping & Returns</h3>
        <div className="space-y-3 text-sm text-gray-600">
          <p><strong className="text-gray-900">Free Shipping:</strong> On orders over ₦10,000</p>
          <p><strong className="text-gray-900">Standard:</strong> 2-5 business days</p>
          <p><strong className="text-gray-900">Express:</strong> Next day delivery (select areas)</p>
          <p><strong className="text-gray-900">Returns:</strong> 30-day money-back guarantee</p>
        </div>
      </div>

      {/* Contact Support */}
      <div className="bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20 rounded-lg p-6">
        <h3 className="text-lg font-bold mb-3">Need Help?</h3>
        <p className="text-sm text-gray-600 mb-4">
          Our customer service team is here to help with any questions.
        </p>
        <div className="space-y-2">
          <a
            href="tel:+2348137454245"
            className="flex items-center gap-2 text-accent hover:text-accent-700 font-medium text-sm transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            +234 813 745 4245
          </a>
          <Link
            to="/support"
            className="flex items-center gap-2 text-accent hover:text-accent-700 font-medium text-sm transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
            Contact Support
          </Link>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-bold mb-4">Related Products</h3>
          <div className="space-y-4">
            {relatedProducts.slice(0, 4).map((relatedProduct) => (
              <Link
                key={relatedProduct.id}
                to={`/products/${relatedProduct.id}`}
                className="flex gap-4 group hover:bg-gray-50 p-2 rounded-lg transition-colors"
              >
                <div className="w-20 h-20 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                  <img
                    src={relatedProduct.image}
                    alt={relatedProduct.name}
                    className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/200x200/f5f5f5/999999?text=${encodeURIComponent(relatedProduct.name)}`
                    }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-gray-900 group-hover:text-accent transition-colors line-clamp-2 mb-1">
                    {relatedProduct.name}
                  </h4>
                  <p className="text-sm font-bold text-accent">
                    {formatPrice(relatedProduct.price)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Share Product */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-bold mb-4">Share Product</h3>
        <div className="flex gap-3">
          <button
            className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
            onClick={() => {
              const url = window.location.href
              window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank')
            }}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
            Share
          </button>
          <button
            className="flex-1 px-4 py-2 bg-black hover:bg-gray-800 text-white rounded-lg text-sm font-medium transition-colors"
            onClick={() => {
              const url = window.location.href
              navigator.clipboard.writeText(url)
              alert('Link copied to clipboard!')
            }}
          >
            Copy Link
          </button>
        </div>
      </div>
    </aside>
  )
}

ProductDetailSidebar.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    inStock: PropTypes.bool,
  }).isRequired,
  relatedProducts: PropTypes.array,
}

export default ProductDetailSidebar

