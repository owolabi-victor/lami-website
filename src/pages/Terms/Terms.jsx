import Button from '../../components/atoms/Button'

/**
 * Terms & Conditions page component
 */
function Terms() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Terms & Conditions</h1>
      <div className="max-w-4xl">
        <div className="bg-white border rounded-lg p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">Agreement to Terms</h2>
            <p className="text-gray-600 mb-4">
              By accessing and using this website, you agree to be bound by these Terms and Conditions.
              If you do not agree with any part of these terms, please do not use our website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Use of Website</h2>
            <p className="text-gray-600 mb-4">You agree to use this website only for lawful purposes and in a way that:</p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
              <li>Does not infringe the rights of others</li>
              <li>Does not interfere with or disrupt the website</li>
              <li>Does not attempt to gain unauthorized access to any part of the website</li>
              <li>Complies with all applicable laws and regulations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Product Information</h2>
            <p className="text-gray-600 mb-4">
              We strive to provide accurate product information, but we do not warrant that product
              descriptions or other content on this site is accurate, complete, or error-free.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Pricing</h2>
            <p className="text-gray-600 mb-4">
              All prices are in Nigerian Naira (₦) and are subject to change without notice. We reserve
              the right to correct any pricing errors, even after an order has been placed.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Orders</h2>
            <p className="text-gray-600 mb-4">
              When you place an order, you are making an offer to purchase products at the prices stated.
              We reserve the right to accept or reject any order. If we reject your order, we will notify
              you and provide a full refund if payment has been made.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Limitation of Liability</h2>
            <p className="text-gray-600 mb-4">
              To the fullest extent permitted by law, lamistyles shall not be liable for any indirect,
              incidental, special, or consequential damages arising from your use of this website or
              purchase of products.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Governing Law</h2>
            <p className="text-gray-600 mb-4">
              These Terms and Conditions are governed by the laws of Nigeria. Any disputes arising from
              these terms shall be subject to the exclusive jurisdiction of Nigerian courts.
            </p>
          </section>

          <div className="pt-6 border-t">
            <p className="text-gray-500 text-sm">
              Last updated: December 2024. We reserve the right to modify these terms at any time.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Terms

