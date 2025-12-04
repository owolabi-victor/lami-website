import { useState } from 'react'
import Button from '../../components/atoms/Button'

/**
 * Contact Us page component
 */
function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for contacting us! We will get back to you as soon as possible.')
    setName('')
    setEmail('')
    setSubject('')
    setMessage('')
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
      <p className="text-xl text-gray-600 mb-12">
        Have a question or need help? We're here to assist you.
      </p>

      <div className="grid md:grid-cols-2 gap-8 max-w-6xl">
        <div className="space-y-6">
          <div className="bg-white border rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-4">Get in Touch</h3>
            <div className="space-y-4">
              <div>
                <p className="font-semibold mb-1">Phone</p>
                <p className="text-gray-600">+234 813 745 4245</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Email</p>
                <p className="text-gray-600">info@lamistyles.com</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Business Hours</p>
                <p className="text-gray-600">Monday - Saturday: 9:00 AM - 6:00 PM</p>
                <p className="text-gray-600">Sunday: Closed</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Address</p>
                <p className="text-gray-600">
                  1487 Rocky Horse Carrefour<br />
                  1487 Rocky Horse Arlington, TX 16819 United
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white border rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a href="#" className="text-gray-600 hover:text-accent transition-colors">
                Facebook
              </a>
              <a href="#" className="text-gray-600 hover:text-accent transition-colors">
                Twitter
              </a>
              <a href="#" className="text-gray-600 hover:text-accent transition-colors">
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-8">
          <h2 className="text-2xl font-semibold mb-6">Send Us a Message</h2>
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
              <label htmlFor="subject" className="block text-sm font-semibold mb-2">
                Subject <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                required
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold mb-2">
                Message <span className="text-red-500">*</span>
              </label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                rows="6"
                required
              />
            </div>

            <Button type="submit" className="w-full sm:w-auto">
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact

