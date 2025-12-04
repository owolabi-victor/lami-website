import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../../components/atoms/Button'

/**
 * Product Support page component
 */
function Support() {
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Support request submitted! We will get back to you soon.')
    setSubject('')
    setMessage('')
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4">Product Support</h1>
      <p className="text-xl text-gray-600 mb-12">
        Need help with your purchase? We're here to assist you.
      </p>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="bg-white border rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
          <div className="space-y-3 text-gray-600">
            <p>
              <span className="font-semibold">Phone:</span> +234 813 745 4245
            </p>
            <p>
              <span className="font-semibold">Email:</span> support@lamistyles.com
            </p>
            <p>
              <span className="font-semibold">Hours:</span> Mon-Sat, 9AM-6PM
            </p>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/returns" className="text-accent hover:underline">
                Return Policy
              </Link>
            </li>
            <li>
              <Link to="/tracking" className="text-accent hover:underline">
                Track Your Order
              </Link>
            </li>
            <li>
              <Link to="/service" className="text-accent hover:underline">
                Service Center
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-white border rounded-lg p-8 max-w-2xl">
        <h2 className="text-2xl font-semibold mb-4">Send Us a Message</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="subject" className="block text-sm font-semibold mb-2">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg"
              placeholder="What can we help you with?"
              required
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-semibold mb-2">
              Message
            </label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg"
              rows="6"
              placeholder="Tell us more about your issue..."
              required
            />
          </div>

          <Button type="submit">Send Message</Button>
        </form>
      </div>
    </div>
  )
}

export default Support

