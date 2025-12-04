import { useState } from 'react'
import Button from '../../components/atoms/Button'

/**
 * Affiliate page component
 */
function Affiliate() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [website, setWebsite] = useState('')
  const [reason, setReason] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your interest! We will review your application and contact you soon.')
    setName('')
    setEmail('')
    setWebsite('')
    setReason('')
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4">Affiliate Program</h1>
      <p className="text-xl text-gray-600 mb-12">
        Join our affiliate program and earn commissions by promoting our products
      </p>

      <div className="max-w-4xl">
        <div className="bg-white border rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Why Join Our Affiliate Program?</h2>
          <ul className="space-y-3 text-gray-600 mb-6">
            <li>• Competitive commission rates</li>
            <li>• Easy-to-use tracking system</li>
            <li>• Marketing materials provided</li>
            <li>• Regular payouts</li>
            <li>• Dedicated affiliate support</li>
          </ul>
        </div>

        <div className="bg-white border rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">1</div>
              <h3 className="font-semibold mb-2">Sign Up</h3>
              <p className="text-gray-600 text-sm">Apply to join our affiliate program</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">2</div>
              <h3 className="font-semibold mb-2">Promote</h3>
              <p className="text-gray-600 text-sm">Share your unique affiliate links</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">3</div>
              <h3 className="font-semibold mb-2">Earn</h3>
              <p className="text-gray-600 text-sm">Get paid for every sale you refer</p>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-8">
          <h2 className="text-2xl font-semibold mb-4">Apply Now</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold mb-2">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                required
              />
            </div>

            <div>
              <label htmlFor="website" className="block text-sm font-semibold mb-2">
                Website/Blog URL
              </label>
              <input
                type="url"
                id="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                placeholder="https://example.com"
              />
            </div>

            <div>
              <label htmlFor="reason" className="block text-sm font-semibold mb-2">
                Why do you want to join our affiliate program? <span className="text-red-500">*</span>
              </label>
              <textarea
                id="reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                rows="4"
                required
              />
            </div>

            <Button type="submit" className="w-full sm:w-auto">
              Submit Application
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Affiliate

