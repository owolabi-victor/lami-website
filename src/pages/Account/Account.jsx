import { Link } from 'react-router-dom'
import Button from '../../components/atoms/Button'

/**
 * Your Account page component
 */
function Account() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Your Account</h1>
      <div className="max-w-4xl">
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Link to="/profile" className="bg-white border rounded-lg p-6 hover:shadow-lg transition-shadow">
            <h3 className="text-xl font-semibold mb-2">Profile Information</h3>
            <p className="text-gray-600 text-sm">View and edit your personal information</p>
          </Link>

          <Link to="/orders" className="bg-white border rounded-lg p-6 hover:shadow-lg transition-shadow">
            <h3 className="text-xl font-semibold mb-2">Order History</h3>
            <p className="text-gray-600 text-sm">Track and view your past orders</p>
          </Link>

          <Link to="/returns" className="bg-white border rounded-lg p-6 hover:shadow-lg transition-shadow">
            <h3 className="text-xl font-semibold mb-2">Returns & Exchanges</h3>
            <p className="text-gray-600 text-sm">Manage returns and exchanges</p>
          </Link>

          <Link to="/support" className="bg-white border rounded-lg p-6 hover:shadow-lg transition-shadow">
            <h3 className="text-xl font-semibold mb-2">Support</h3>
            <p className="text-gray-600 text-sm">Get help with your account or orders</p>
          </Link>
        </div>

        <div className="bg-white border rounded-lg p-8">
          <h2 className="text-2xl font-semibold mb-4">Quick Actions</h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/products">
              <Button>Continue Shopping</Button>
            </Link>
            <Link to="/cart">
              <Button variant="outline">View Cart</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Account

