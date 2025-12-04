import { Link } from 'react-router-dom'
import Button from '../../components/atoms/Button'

/**
 * Careers page component
 */
function Careers() {
  const openPositions = [
    {
      title: 'Sales Associate',
      location: 'Lagos, Nigeria',
      type: 'Full-time',
    },
    {
      title: 'Customer Service Representative',
      location: 'Remote',
      type: 'Full-time',
    },
    {
      title: 'Store Manager',
      location: 'Abuja, Nigeria',
      type: 'Full-time',
    },
  ]

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4">Careers</h1>
      <p className="text-xl text-gray-600 mb-12">
        Join our team and help shape the future of eyewear fashion
      </p>

      <div className="max-w-4xl">
        <div className="bg-white border rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Why Work With Us?</h2>
          <ul className="space-y-3 text-gray-600">
            <li>• Competitive salary and benefits package</li>
            <li>• Opportunity for career growth and development</li>
            <li>• Dynamic and supportive work environment</li>
            <li>• Employee discounts on products</li>
            <li>• Training and professional development opportunities</li>
          </ul>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-6">Open Positions</h2>
          {openPositions.length === 0 ? (
            <div className="bg-white border rounded-lg p-8 text-center">
              <p className="text-gray-600">No open positions at the moment.</p>
              <p className="text-gray-600 mt-2">Check back soon or send us your resume!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {openPositions.map((position, index) => (
                <div key={index} className="bg-white border rounded-lg p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{position.title}</h3>
                      <p className="text-gray-600 text-sm">
                        {position.location} • {position.type}
                      </p>
                    </div>
                    <Button variant="outline" className="mt-4 sm:mt-0">
                      Apply Now
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white border rounded-lg p-8">
          <h2 className="text-2xl font-semibold mb-4">Don't See a Position?</h2>
          <p className="text-gray-600 mb-6">
            We're always looking for talented individuals. Send us your resume and we'll keep it on file
            for future opportunities.
          </p>
          <Link to="/contact">
            <Button>Contact Us</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Careers

