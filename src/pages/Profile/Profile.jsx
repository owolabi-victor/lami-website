import { Link } from 'react-router-dom'
import Button from '../../components/atoms/Button'

/**
 * User profile page component (UI only)
 */
function Profile() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Profile</h1>
      <div className="max-w-2xl">
        <div className="border rounded-lg p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Account Information</h2>
          <p className="text-gray-600">
            This is a UI-only profile page. In a real application, user information would be displayed here.
          </p>
        </div>
        <div className="flex gap-4">
          <Link to="/products">
            <Button variant="outline">Continue Shopping</Button>
          </Link>
          <Link to="/cart">
            <Button>View Cart</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Profile
