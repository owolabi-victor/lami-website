import { Link } from 'react-router-dom'
import Button from '../../components/atoms/Button'

/**
 * Purchase page component
 */
function Purchase() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Purchase</h1>
      <div className="max-w-3xl">
        <div className="bg-white border rounded-lg p-8 mb-6">
          <h2 className="text-2xl font-semibold mb-4">Complete Your Purchase</h2>
          <p className="text-gray-600 mb-6">
            Ready to complete your purchase? You can view your cart, proceed to checkout, or continue shopping.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/cart">
              <Button className="w-full sm:w-auto">View Cart</Button>
            </Link>
            <Link to="/checkout">
              <Button variant="accent" className="w-full sm:w-auto">
                Proceed to Checkout
              </Button>
            </Link>
            <Link to="/products">
              <Button variant="outline" className="w-full sm:w-auto">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-8">
          <h2 className="text-2xl font-semibold mb-4">Payment Options</h2>
          <ul className="space-y-3 text-gray-600">
            <li>• Credit/Debit Cards (Visa, Mastercard, Verve)</li>
            <li>• Bank Transfer</li>
            <li>• Pay on Delivery</li>
            <li>• Mobile Money</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Purchase

