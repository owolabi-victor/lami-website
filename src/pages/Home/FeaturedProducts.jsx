import { useState } from 'react'
import ProductCard from '../../components/molecules/ProductCard'
import { mockProducts } from '../../data/mockData'
import { useCart } from '../../hooks/useCart'
import { useToastContext } from '../../contexts/ToastContext'

/**
 * Featured products section
 */
function FeaturedProducts() {
  const { addItem } = useCart()
  const { showToast } = useToastContext()
  const [products] = useState(mockProducts.slice(0, 3))

  const handleAddToCart = (productOrItem) => {
    const item = typeof productOrItem.quantity !== 'undefined' 
      ? productOrItem 
      : { ...productOrItem, quantity: 1 }
    addItem(item)
    const quantity = item.quantity || 1
    showToast(
      `${quantity > 1 ? `${quantity}x ` : ''}${item.name} added to cart!`,
      'success',
      3000
    )
  }

  return (
    <section className="container mx-auto px-4 py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="text-center mb-12">
        <h2 className="section-title">Featured Products</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Discover our handpicked selection of premium eyewear
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>
    </section>
  )
}

export default FeaturedProducts
