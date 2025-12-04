import { useState } from 'react'
import ProductCard from '../../components/molecules/ProductCard'
import { mockProducts } from '../../data/mockData'
import { useCart } from '../../hooks/useCart'
import { useToastContext } from '../../contexts/ToastContext'

/**
 * New products section
 */
function NewProducts() {
  const { addItem } = useCart()
  const { showToast } = useToastContext()
  // Show latest 10 products as "new"
  const [products] = useState(mockProducts.slice(0, 10))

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
    <section className="container mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-center mb-12">New Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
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

export default NewProducts
