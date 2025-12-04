import Button from '../../components/atoms/Button'

/**
 * Policies & Rules page component
 */
function Policies() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Policies & Rules</h1>
      <div className="max-w-4xl">
        <div className="bg-white border rounded-lg p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">Privacy Policy</h2>
            <p className="text-gray-600 mb-4">
              We respect your privacy and are committed to protecting your personal information. We collect
              only the information necessary to process your orders and improve your shopping experience.
            </p>
            <p className="text-gray-600">
              Your data is stored securely and never shared with third parties without your consent, except
              as required by law or to fulfill your orders.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Return & Refund Policy</h2>
            <p className="text-gray-600 mb-4">
              You may return items within 30 days of delivery, provided they are in original condition
              with tags attached. Refunds will be processed within 5-7 business days after we receive
              the returned items.
            </p>
            <p className="text-gray-600">
              Prescription lenses and custom-made items are non-refundable unless defective.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Shipping Policy</h2>
            <p className="text-gray-600 mb-4">
              We ship to all states in Nigeria. Standard shipping takes 2-5 business days. Express and
              same-day delivery options are available in select areas.
            </p>
            <p className="text-gray-600">
              Free shipping is available for orders over ₦10,000. All orders are carefully packaged to
              ensure safe delivery.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Payment Policy</h2>
            <p className="text-gray-600 mb-4">
              We accept multiple payment methods including credit/debit cards, bank transfers, and
              pay-on-delivery. All payments are processed securely.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Product Policy</h2>
            <p className="text-gray-600 mb-4">
              We strive to accurately represent all products. However, colors may vary slightly due to
              monitor settings. If you receive an item that significantly differs from the description,
              please contact us for a return or exchange.
            </p>
          </section>

          <div className="pt-6 border-t">
            <p className="text-gray-500 text-sm">
              Last updated: December 2024. We reserve the right to update these policies at any time.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Policies

