import Button from '../../components/atoms/Button'

/**
 * License Policy page component
 */
function License() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">License Policy</h1>
      <div className="max-w-4xl">
        <div className="bg-white border rounded-lg p-8 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4">Intellectual Property</h2>
            <p className="text-gray-600 mb-4">
              All content on this website, including but not limited to text, graphics, logos, images, and software,
              is the property of lamistyles and is protected by copyright and other intellectual property laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">License to Use</h2>
            <p className="text-gray-600 mb-4">
              You are granted a limited, non-exclusive, non-transferable license to access and use this website
              for personal, non-commercial purposes. You may not:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
              <li>Reproduce or distribute any content without permission</li>
              <li>Use our trademarks or logos without authorization</li>
              <li>Reverse engineer or attempt to extract source code</li>
              <li>Use automated systems to access or scrape our website</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Product Images</h2>
            <p className="text-gray-600 mb-4">
              Product images are provided for informational purposes only. We reserve the right to update or
              change product images at any time without notice.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Third-Party Content</h2>
            <p className="text-gray-600 mb-4">
              Some content on our website may be owned by third parties. Use of such content is subject to
              the respective third party's terms and conditions.
            </p>
          </section>

          <div className="pt-6 border-t">
            <p className="text-gray-500 text-sm">
              Last updated: December 2024
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default License

