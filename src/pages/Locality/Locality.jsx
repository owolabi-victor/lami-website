import Button from '../../components/atoms/Button'

/**
 * Locality page component
 */
function Locality() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Locality & Shipping</h1>
      <div className="max-w-4xl">
        <div className="bg-white border rounded-lg p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">Shipping Areas</h2>
            <p className="text-gray-600 mb-4">
              We currently ship to all states in Nigeria. Shipping times and costs may vary by location.
            </p>
            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold mb-2">Major Cities</h3>
                <p className="text-gray-600 text-sm">
                  Lagos, Abuja, Port Harcourt, Kano, Ibadan - 2-3 business days
                </p>
              </div>
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold mb-2">Other Areas</h3>
                <p className="text-gray-600 text-sm">
                  Other states and cities - 3-5 business days
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Shipping Rates</h2>
            <ul className="space-y-2 text-gray-600">
              <li>• Standard Shipping: ₦1,500 (Free for orders over ₦10,000)</li>
              <li>• Express Shipping: ₦3,000 (Next day delivery in major cities)</li>
              <li>• Same Day Delivery: ₦5,000 (Available in select areas)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Store Locations</h2>
            <div className="space-y-4">
              <div className="border rounded-lg p-4">
                <h3 className="font-semibold mb-2">Lagos Store</h3>
                <p className="text-gray-600 text-sm">
                  1487 Rocky Horse Carrefour, Lagos, Nigeria
                </p>
                <p className="text-gray-600 text-sm mt-1">Phone: +234 813 745 4245</p>
              </div>
            </div>
          </section>

          <div className="pt-6 border-t">
            <p className="text-gray-500 text-sm">
              For international shipping inquiries, please{' '}
              <a href="/contact" className="text-accent hover:underline">contact us</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Locality

