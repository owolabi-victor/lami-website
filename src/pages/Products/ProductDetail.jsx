import { useParams, useNavigate } from 'react-router-dom'
import { useState, useMemo } from 'react'
import Button from '../../components/atoms/Button'
import ProductDetailSidebar from '../../components/organisms/ProductDetailSidebar'
import { mockProducts } from '../../data/mockData'
import { useCart } from '../../hooks/useCart'
import { useToastContext } from '../../contexts/ToastContext'
import { formatPrice } from '../../utils/formatters'

/**
 * Product detail page component with sidebar
 */
function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addItem } = useCart()
  const { showToast } = useToastContext()
  const [quantity, setQuantity] = useState(1)

  const product = mockProducts.find((p) => p.id === parseInt(id))

  // Get related products (same category, excluding current product)
  const relatedProducts = useMemo(() => {
    if (!product) return []
    return mockProducts
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4)
  }, [product])

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Product not found</h1>
        <Button onClick={() => navigate('/products')}>Back to Products</Button>
      </div>
    )
  }

  const handleAddToCart = () => {
    addItem({ ...product, quantity })
    showToast(
      `${quantity > 1 ? `${quantity}x ` : ''}${product.name} added to cart!`,
      'success',
      3000
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Product Image - Smaller Size */}
        <div className="lg:col-span-4">
          <div className="aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden sticky top-4">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain p-6"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/400x600?text=No+Image'
              }}
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="lg:col-span-5">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{product.name}</h1>
          <p className="text-2xl font-bold text-accent mb-6">
            {formatPrice(product.price)}
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>

          {/* Stock Status */}
          <div className="mb-6 flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${product.inStock ? 'bg-green-500' : 'bg-red-500'}`}></div>
            <span className={`text-sm font-medium ${product.inStock ? 'text-green-700' : 'text-red-700'}`}>
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>

          {/* Quantity Selector */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Quantity</label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 border-2 border-gray-300 rounded-lg hover:bg-gray-100 hover:border-accent transition-colors font-bold"
              >
                -
              </button>
              <span className="text-lg font-medium w-12 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 border-2 border-gray-300 rounded-lg hover:bg-gray-100 hover:border-accent transition-colors font-bold"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <Button 
            size="lg" 
            className="w-full mb-6" 
            onClick={handleAddToCart}
            disabled={!product.inStock}
          >
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </Button>

          {/* Additional Info */}
          <div className="border-t pt-6">
            <h3 className="font-semibold mb-4 text-lg">Product Details</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex justify-between">
                <span className="font-medium text-gray-700">Category:</span>
                <span>{product.category}</span>
              </li>
              <li className="flex justify-between">
                <span className="font-medium text-gray-700">Status:</span>
                <span className={product.inStock ? 'text-green-600' : 'text-red-600'}>
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </li>
              <li className="flex justify-between">
                <span className="font-medium text-gray-700">Product ID:</span>
                <span>#{product.id.toString().padStart(4, '0')}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-3">
          <ProductDetailSidebar 
            product={product} 
            relatedProducts={relatedProducts}
          />
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
