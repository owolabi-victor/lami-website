import { useState } from 'react'
import PropTypes from 'prop-types'

/**
 * E-commerce Sidebar Component with filters
 */
function Sidebar({ 
  categories = [],
  selectedCategories = [],
  onCategoryChange,
  priceRange = [0, 50000],
  onPriceRangeChange,
  sortBy = '',
  onSortChange,
  showInStockOnly = false,
  onStockFilterChange,
  onClearFilters,
  productCount = 0,
}) {
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  return (
    <>
      {/* Mobile Filter Button */}
      <div className="lg:hidden mb-4">
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="w-full flex items-center justify-between px-4 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <span className="font-semibold text-gray-900">Filters</span>
          <svg
            className={`w-5 h-5 transition-transform ${isMobileOpen ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } fixed lg:relative inset-y-0 left-0 lg:left-auto w-80 lg:w-64 z-50 lg:z-auto bg-white border border-gray-200 rounded-lg lg:rounded-lg p-6 h-full lg:h-fit overflow-y-auto lg:sticky lg:top-4 transition-transform duration-300 ease-in-out`}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Filters</h2>
          {onClearFilters && (
            <button
              onClick={onClearFilters}
              className="text-sm text-accent hover:text-accent-700 font-medium transition-colors"
            >
              Clear All
            </button>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6 pb-6 border-b border-gray-200">
          <p className="text-sm text-gray-600">
            <span className="font-semibold text-gray-900">{productCount}</span> products found
          </p>
        </div>

        {/* Sort Options */}
        <div className="mb-6 pb-6 border-b border-gray-200">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Sort By</h3>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-colors"
          >
            <option value="">Default</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name-asc">Name: A to Z</option>
            <option value="name-desc">Name: Z to A</option>
            <option value="newest">Newest First</option>
          </select>
        </div>

        {/* Category Filter */}
        <div className="mb-6 pb-6 border-b border-gray-200">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Categories</h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {categories.map((category) => (
              <label
                key={category.id || category.slug}
                className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
              >
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category.slug || category.name)}
                  onChange={() => {
                    const slug = category.slug || category.name
                    if (selectedCategories.includes(slug)) {
                      onCategoryChange(selectedCategories.filter((c) => c !== slug))
                    } else {
                      onCategoryChange([...selectedCategories, slug])
                    }
                  }}
                  className="w-4 h-4 text-accent border-gray-300 rounded focus:ring-accent focus:ring-2"
                />
                <span className="text-sm text-gray-700">{category.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Range Filter */}
        <div className="mb-6 pb-6 border-b border-gray-200">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Price Range</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="0"
                placeholder="Min"
                value={priceRange[0] || ''}
                onChange={(e) =>
                  onPriceRangeChange([Number(e.target.value) || 0, priceRange[1]])
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none text-sm"
              />
              <span className="text-gray-500">-</span>
              <input
                type="number"
                min="0"
                placeholder="Max"
                value={priceRange[1] || ''}
                onChange={(e) =>
                  onPriceRangeChange([priceRange[0], Number(e.target.value) || 50000])
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none text-sm"
              />
            </div>
            {/* Quick Price Filters */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => onPriceRangeChange([0, 5000])}
                className="px-3 py-1 text-xs bg-gray-100 hover:bg-accent hover:text-white rounded-full transition-colors"
              >
                Under ₦5,000
              </button>
              <button
                onClick={() => onPriceRangeChange([5000, 10000])}
                className="px-3 py-1 text-xs bg-gray-100 hover:bg-accent hover:text-white rounded-full transition-colors"
              >
                ₦5k - ₦10k
              </button>
              <button
                onClick={() => onPriceRangeChange([10000, 15000])}
                className="px-3 py-1 text-xs bg-gray-100 hover:bg-accent hover:text-white rounded-full transition-colors"
              >
                ₦10k - ₦15k
              </button>
              <button
                onClick={() => onPriceRangeChange([15000, 50000])}
                className="px-3 py-1 text-xs bg-gray-100 hover:bg-accent hover:text-white rounded-full transition-colors"
              >
                Above ₦15k
              </button>
            </div>
          </div>
        </div>

        {/* Availability Filter */}
        <div className="mb-6">
          <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors">
            <input
              type="checkbox"
              checked={showInStockOnly}
              onChange={(e) => onStockFilterChange(e.target.checked)}
              className="w-4 h-4 text-accent border-gray-300 rounded focus:ring-accent focus:ring-2"
            />
            <span className="text-sm font-semibold text-gray-900">In Stock Only</span>
          </label>
        </div>
      </aside>

      {/* Close Button for Mobile */}
      {isMobileOpen && (
        <button
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden fixed top-4 right-4 z-[60] bg-white p-2 rounded-full shadow-lg hover:bg-gray-100 transition-colors"
          aria-label="Close filters"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
    </>
  )
}

Sidebar.propTypes = {
  categories: PropTypes.array,
  selectedCategories: PropTypes.array,
  onCategoryChange: PropTypes.func.isRequired,
  priceRange: PropTypes.array,
  onPriceRangeChange: PropTypes.func.isRequired,
  sortBy: PropTypes.string,
  onSortChange: PropTypes.func.isRequired,
  showInStockOnly: PropTypes.bool,
  onStockFilterChange: PropTypes.func.isRequired,
  onClearFilters: PropTypes.func,
  productCount: PropTypes.number,
}

export default Sidebar

