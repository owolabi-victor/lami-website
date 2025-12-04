import { useState } from 'react'
import Button from '../../components/atoms/Button'

/**
 * Gift Card page component
 */
function GiftCard() {
  const [amount, setAmount] = useState('')
  const [recipient, setRecipient] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Gift card purchase feature coming soon!')
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Gift Cards</h1>
      <div className="max-w-2xl">
        <div className="bg-white border rounded-lg p-8 mb-6">
          <h2 className="text-2xl font-semibold mb-4">Purchase a Gift Card</h2>
          <p className="text-gray-600 mb-6">
            Give the gift of style! Purchase a gift card for your loved ones.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="amount" className="block text-sm font-semibold mb-2">
                Amount (₦)
              </label>
              <input
                type="number"
                id="amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                placeholder="Enter amount"
                min="1000"
                required
              />
            </div>

            <div>
              <label htmlFor="recipient" className="block text-sm font-semibold mb-2">
                Recipient Email
              </label>
              <input
                type="email"
                id="recipient"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                placeholder="recipient@example.com"
                required
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold mb-2">
                Message (Optional)
              </label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                rows="4"
                placeholder="Add a personal message..."
              />
            </div>

            <Button type="submit" className="w-full sm:w-auto">
              Purchase Gift Card
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default GiftCard

