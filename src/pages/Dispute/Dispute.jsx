import { useState } from 'react'
import Button from '../../components/atoms/Button'

/**
 * Submit a Dispute page component
 */
function Dispute() {
  const [orderId, setOrderId] = useState('')
  const [reason, setReason] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Dispute submitted successfully! Our team will review and respond within 2-3 business days.')
    setOrderId('')
    setReason('')
    setDescription('')
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4">Submit a Dispute</h1>
      <p className="text-xl text-gray-600 mb-12">
        Have an issue with your order? Submit a dispute and we'll help resolve it.
      </p>

      <div className="max-w-2xl">
        <div className="bg-white border rounded-lg p-8 mb-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="orderId" className="block text-sm font-semibold mb-2">
                Order ID <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="orderId"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                placeholder="Enter your order ID"
                required
              />
            </div>

            <div>
              <label htmlFor="reason" className="block text-sm font-semibold mb-2">
                Reason for Dispute <span className="text-red-500">*</span>
              </label>
              <select
                id="reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                required
              >
                <option value="">Select a reason</option>
                <option value="damaged">Item was damaged</option>
                <option value="wrong-item">Wrong item received</option>
                <option value="not-received">Item not received</option>
                <option value="defective">Item is defective</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-semibold mb-2">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                rows="6"
                placeholder="Please provide details about your dispute..."
                required
              />
            </div>

            <Button type="submit" className="w-full sm:w-auto">
              Submit Dispute
            </Button>
          </form>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-2 text-blue-900">What happens next?</h3>
          <ul className="text-blue-800 space-y-2 text-sm">
            <li>• We'll review your dispute within 2-3 business days</li>
            <li>• You'll receive an email confirmation and updates</li>
            <li>• Our team will investigate and provide a resolution</li>
            <li>• If needed, we may request additional information</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Dispute

