import { Link } from 'react-router-dom'
import Button from '../../components/atoms/Button'

/**
 * Returns Center page component
 */
function Returns() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Returns Center</h1>
      <div className="max-w-3xl">
        <div className="bg-white border rounded-lg p-8 mb-6">
          <h2 className="text-2xl font-semibold mb-4">Return Policy</h2>
          <p className="text-gray-600 mb-4">
            We want you to be completely satisfied with your purchase. You can return items within 30 days of delivery.
          </p>
          <h3 className="text-xl font-semibold mb-3 mt-6">Return Conditions</h3>
          <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
            <li>Items must be in original condition with tags attached</li>
            <li>Original packaging and receipt required</li>
            <li>Items must be unworn and unused</li>
            <li>Prescription lenses cannot be returned</li>
          </ul>
          <div className="flex gap-4 mt-8">
            <Button>Start Return</Button>
            <Link to="/contact">
              <Button variant="outline">Contact Support</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Returns

