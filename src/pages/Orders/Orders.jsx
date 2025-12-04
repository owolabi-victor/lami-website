import { Link } from 'react-router-dom'
import Button from '../../components/atoms/Button'

/**
 * Order History page component
 */
function Orders() {
  // Mock order data - in real app, this would come from API
  const orders = [
    {
      id: 'ORD-12345',
      date: 'December 15, 2024',
      status: 'Delivered',
      total: 14000,
      items: 2,
    },
    {
      id: 'ORD-12344',
      date: 'December 10, 2024',
      status: 'In Transit',
      total: 10000,
      items: 1,
    },
  ]

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Order History</h1>
      <div className="max-w-4xl">
        {orders.length === 0 ? (
          <div className="bg-white border rounded-lg p-8 text-center">
            <p className="text-gray-600 mb-6">You haven't placed any orders yet.</p>
            <Link to="/products">
              <Button>Start Shopping</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-white border rounded-lg p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-1">Order {order.id}</h3>
                    <p className="text-gray-600 text-sm">Placed on {order.date}</p>
                  </div>
                  <div className="mt-4 sm:mt-0 text-right">
                    <p className="text-lg font-semibold">₦{order.total.toLocaleString()}</p>
                    <span className={`inline-block mt-1 px-3 py-1 rounded-full text-sm font-semibold ${
                      order.status === 'Delivered'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>
                <div className="flex gap-4 mt-4">
                  <Link to={`/tracking?order=${order.id}`}>
                    <Button variant="outline" size="sm">
                      Track Order
                    </Button>
                  </Link>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                  {order.status === 'Delivered' && (
                    <Button variant="outline" size="sm">
                      Reorder
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Orders

