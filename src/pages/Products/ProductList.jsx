import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../../components/molecules/ProductCard'
import Sidebar from '../../components/organisms/Sidebar'
import { mockProducts, mockCategories } from '../../data/mockData'
import { useCart } from '../../hooks/useCart'
import { useToastContext } from '../../contexts/ToastContext'

/**
 * Product list page component with sidebar filters
 */
function ProductList() {
  const { addItem } = useCart()
  const { showToast } = useToastContext()
  const [searchParams, setSearchParams] = useSearchParams()
  
  // Filter states
  const [selectedCategories, setSelectedCategories] = useState([])
  const [priceRange, setPriceRange] = useState([0, 50000])
  const [sortBy, setSortBy] = useState('')
  const [showInStockOnly, setShowInStockOnly] = useState(false)

  // Get category from URL params
  useEffect(() => {
    const categoryParam = searchParams.get('category')
    if (categoryParam) {
      // Find category by slug and set it
      const category = mockCategories.find(c => c.slug === categoryParam)
      if (category && !selectedCategories.includes(categoryParam)) {
        setSelectedCategories([categoryParam])
      }
    }
  }, [searchParams])

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = [...mockProducts]

    // Filter by category
    if (selectedCategories.length > 0) {
      filtered = filtered.filter((product) => {
        const categorySlug = product.category.toLowerCase().replace(/\s+/g, '-')
        return selectedCategories.some((selected) => {
          const selectedSlug = selected.toLowerCase().replace(/\s+/g, '-')
          return categorySlug === selectedSlug || 
                 mockCategories.find(c => c.name === product.category)?.slug === selected
        })
      })
    }

    // Filter by price range
    filtered = filtered.filter((product) => {
      const price = product.price || 0
      return price >= priceRange[0] && price <= priceRange[1]
    })

    // Filter by stock
    if (showInStockOnly) {
      filtered = filtered.filter((product) => product.inStock)
    }

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => (a.price || 0) - (b.price || 0))
        break
      case 'price-high':
        filtered.sort((a, b) => (b.price || 0) - (a.price || 0))
        break
      case 'name-asc':
        filtered.sort((a, b) => a.name.localeCompare(b.name))
        break
      case 'name-desc':
        filtered.sort((a, b) => b.name.localeCompare(a.name))
        break
      case 'newest':
        filtered.sort((a, b) => b.id - a.id)
        break
      default:
        // Default order
        break
    }

    return filtered
  }, [selectedCategories, priceRange, sortBy, showInStockOnly])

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

  const handleClearFilters = () => {
    setSelectedCategories([])
    setPriceRange([0, 50000])
    setSortBy('')
    setShowInStockOnly(false)
    setSearchParams({})
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl md:text-4xl font-bold">All Products</h1>
      </div>
      
      <div className="flex flex-col lg:flex-row gap-8 relative">
        {/* Sidebar */}
        <div className="lg:w-64 flex-shrink-0">
          <Sidebar
            categories={mockCategories}
            selectedCategories={selectedCategories}
            onCategoryChange={setSelectedCategories}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
            sortBy={sortBy}
            onSortChange={setSortBy}
            showInStockOnly={showInStockOnly}
            onStockFilterChange={setShowInStockOnly}
            onClearFilters={handleClearFilters}
            productCount={filteredProducts.length}
          />
        </div>

        {/* Products Grid */}
        <div className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-600 text-lg mb-4">No products found</p>
              <p className="text-gray-500 text-sm mb-6">
                Try adjusting your filters to see more results
              </p>
              <button
                onClick={handleClearFilters}
                className="px-6 py-2 bg-accent text-white rounded-lg hover:bg-accent-600 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              {/* Active Filters Display */}
              {(selectedCategories.length > 0 || 
                priceRange[0] > 0 || 
                priceRange[1] < 50000 || 
                showInStockOnly) && (
                <div className="mb-6 flex flex-wrap gap-2 items-center">
                  <span className="text-sm font-semibold text-gray-700">Active Filters:</span>
                  {selectedCategories.map((cat) => (
                    <span
                      key={cat}
                      className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium flex items-center gap-2"
                    >
                      {mockCategories.find((c) => c.slug === cat)?.name || cat}
                      <button
                        onClick={() =>
                          setSelectedCategories(selectedCategories.filter((c) => c !== cat))
                        }
                        className="hover:text-accent-700"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                  {(priceRange[0] > 0 || priceRange[1] < 50000) && (
                    <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium flex items-center gap-2">
                      ₦{priceRange[0].toLocaleString()} - ₦{priceRange[1].toLocaleString()}
                      <button
                        onClick={() => setPriceRange([0, 50000])}
                        className="hover:text-accent-700"
                      >
                        ×
                      </button>
                    </span>
                  )}
                  {showInStockOnly && (
                    <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium flex items-center gap-2">
                      In Stock Only
                      <button
                        onClick={() => setShowInStockOnly(false)}
                        className="hover:text-accent-700"
                      >
                        ×
                      </button>
                    </span>
                  )}
                </div>
              )}

              {/* Products Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductList
