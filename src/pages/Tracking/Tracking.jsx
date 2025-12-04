import { useState } from 'react'
import Button from '../../components/atoms/Button'

/**
 * Order Tracking page component
 */
function Tracking() {
  const [orderId, setOrderId] = useState('')
  const [trackingInfo, setTrackingInfo] = useState(null)

  const handleTrack = (e) => {
    e.preventDefault()
    // Mock tracking info - in real app, this would fetch from API
    setTrackingInfo({
      orderId: orderId,
      status: 'In Transit',
      estimatedDelivery: 'December 25, 2024',
      location: 'Lagos, Nigeria',
    })
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Track Your Order</h1>
      <div className="max-w-2xl">
        <div className="bg-white border rounded-lg p-8 mb-6">
          <form onSubmit={handleTrack} className="mb-6">
            <label htmlFor="orderId" className="block text-sm font-semibold mb-2">
              Order ID or Tracking Number
            </label>
            <input
              type="text"
              id="orderId"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-4"
              placeholder="Enter your order ID or tracking number"
              required
            />
            <Button type="submit" className="w-full sm:w-auto">
              Track Order
            </Button>
          </form>

          {trackingInfo && (
            <div className="bg-gray-50 border rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-4">Tracking Information</h3>
              <div className="space-y-3">
                <div>
                  <span className="font-semibold">Order ID:</span> {trackingInfo.orderId}
                </div>
                <div>
                  <span className="font-semibold">Status:</span>{' '}
                  <span className="text-accent font-semibold">{trackingInfo.status}</span>
                </div>
                <div>
                  <span className="font-semibold">Estimated Delivery:</span> {trackingInfo.estimatedDelivery}
                </div>
                <div>
                  <span className="font-semibold">Current Location:</span> {trackingInfo.location}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Tracking

