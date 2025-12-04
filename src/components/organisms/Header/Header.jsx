import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Navigation from './Navigation'
import SearchBar from '../../molecules/SearchBar'
import { useCart } from '../../../hooks/useCart'

/**
 * Modern Header component with enhanced design
 */
function Header() {
  const { totalItems } = useCart()
  const [isScrolled, setIsScrolled] = useState(false)

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg' 
          : 'bg-white shadow-md'
      }`}
    >
      {/* Top bar with contact and account */}
      <div className="bg-gradient-to-r from-primary-900 via-primary-800 to-primary-900 text-white border-b border-primary-700/30">
        <div className="container mx-auto px-4 py-2.5">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-4 md:gap-6 flex-wrap">
              <a 
                href="tel:+2348137454245" 
                className="flex items-center gap-2 hover:text-accent transition-colors group"
              >
                <svg className="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="font-medium">+234 813 745 4245</span>
              </a>
              <Link 
                to="/products" 
                className="hidden sm:flex items-center gap-2 hover:text-accent transition-colors group"
              >
                <svg className="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Store Locator</span>
              </Link>
              <Link 
                to="/tracking" 
                className="hidden md:flex items-center gap-2 hover:text-accent transition-colors group"
              >
                <svg className="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Track Your Order</span>
              </Link>
            </div>
            <Link 
              to="/login" 
              className="flex items-center gap-2 hover:text-accent transition-colors font-medium group"
            >
              <svg className="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span className="hidden sm:inline">Account Login</span>
              <span className="sm:hidden">Login</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20 md:h-24">
          {/* Logo and tagline */}
          <Link to="/" className="flex flex-col group">
            <span className="text-3xl md:text-4xl font-bold text-primary group-hover:text-accent transition-colors duration-300">
              lamistyles
            </span>
            <p className="text-xs text-gray-600 font-medium tracking-wide">
              Home of Style and Luxury
            </p>
          </Link>

          {/* Search */}
          <div className="flex-1 max-w-2xl mx-4 md:mx-8">
            <SearchBar className="hidden lg:block w-full" />
          </div>

          {/* Cart and Account */}
          <div className="flex items-center gap-3 md:gap-6">
            {/* Mobile Search Icon */}
            <button 
              className="lg:hidden p-2 text-gray-700 hover:text-primary transition-colors"
              aria-label="Search"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2 text-gray-700 hover:text-primary transition-all duration-300 group"
            >
              <div className="flex items-center gap-2">
                <svg
                  className="w-6 h-6 group-hover:scale-110 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                <span className="hidden md:inline text-sm font-medium">Cart</span>
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-accent text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-lg animate-bounce">
                    {totalItems}
                  </span>
                )}
              </div>
            </Link>
          </div>
        </div>

        {/* Navigation */}
        <div className="border-t border-gray-200 relative">
          <Navigation />
        </div>
      </div>
    </header>
  )
}

export default Header
