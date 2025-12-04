import { Link } from 'react-router-dom'

/**
 * Modern Top promotional banner component
 */
function TopBanner() {
  return (
    <div className="bg-gradient-to-r from-accent via-accent-600 to-accent-800 text-white py-3 px-4 text-center text-sm font-medium shadow-lg relative overflow-hidden">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M20 20.5V18H0v-2h20v-2H0v-2h20v-2H0V8h20V6H0V4h20V2H0V0h22v20H0v-2h20v2H0v2h20v2H0v2h20v2H0v2h20v2H0v2h22V20.5z'/%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>
      
      <p className="flex items-center justify-center gap-2 relative z-10">
        <span className="animate-bounce text-lg">🎉</span>
        <span className="font-semibold">
          Get <span className="text-2xl font-bold">50% OFF</span> on new items, Limited Time Only!
        </span>
        <Link 
          to="/products" 
          className="underline font-bold hover:text-primary-900 transition-colors ml-2 flex items-center gap-1 group"
        >
          Shop Now
          <svg 
            className="w-4 h-4 group-hover:translate-x-1 transition-transform" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </p>
    </div>
  )
}

export default TopBanner
