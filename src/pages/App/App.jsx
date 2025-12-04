import Button from '../../components/atoms/Button'

/**
 * App Download page component
 */
function AppDownload() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Download Our App</h1>
          <p className="text-xl text-gray-600">
            Shop on the go with our mobile app
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="bg-white border rounded-lg p-8">
            <h2 className="text-2xl font-semibold mb-4">Mobile App Features</h2>
            <ul className="space-y-3 text-gray-600 mb-8">
              <li>✓ Browse and shop from anywhere</li>
              <li>✓ Exclusive mobile-only deals</li>
              <li>✓ Easy order tracking</li>
              <li>✓ Quick checkout</li>
              <li>✓ Push notifications for sales</li>
              <li>✓ Wishlist and favorites</li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#"
                className="inline-block"
                onClick={(e) => {
                  e.preventDefault()
                  alert('App download will be available soon!')
                }}
              >
                <Button className="w-full sm:w-auto">Download for iOS</Button>
              </a>
              <a
                href="#"
                className="inline-block"
                onClick={(e) => {
                  e.preventDefault()
                  alert('App download will be available soon!')
                }}
              >
                <Button variant="outline" className="w-full sm:w-auto">
                  Download for Android
                </Button>
              </a>
            </div>
          </div>

          <div className="text-center">
            <div className="bg-gray-100 rounded-lg p-12">
              <p className="text-gray-400 text-lg">App Preview</p>
              <p className="text-gray-500 text-sm mt-2">Coming Soon</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AppDownload

