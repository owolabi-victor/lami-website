import { Link } from 'react-router-dom'
import Button from '../../components/atoms/Button'

/**
 * Service Center page component
 */
function Service() {
  const services = [
    {
      title: 'Frame Repair',
      description: 'Professional repair services for all eyewear frames',
      icon: '🔧',
    },
    {
      title: 'Lens Replacement',
      description: 'Replace scratched or damaged lenses',
      icon: '👓',
    },
    {
      title: 'Adjustment & Fitting',
      description: 'Expert fitting and adjustments for comfort',
      icon: '⚙️',
    },
    {
      title: 'Cleaning Service',
      description: 'Professional cleaning and maintenance',
      icon: '✨',
    },
  ]

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4">Service Center</h1>
      <p className="text-xl text-gray-600 mb-12">
        Professional eyewear services to keep your glasses in perfect condition
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {services.map((service, index) => (
          <div key={index} className="bg-white border rounded-lg p-6 text-center">
            <div className="text-4xl mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
            <p className="text-gray-600 text-sm">{service.description}</p>
          </div>
        ))}
      </div>

      <div className="bg-white border rounded-lg p-8 max-w-2xl">
        <h2 className="text-2xl font-semibold mb-4">Book a Service</h2>
        <p className="text-gray-600 mb-6">
          Contact us to schedule a service appointment or visit our store.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link to="/contact">
            <Button>Contact Us</Button>
          </Link>
          <Button variant="outline">Find Store Location</Button>
        </div>
      </div>
    </div>
  )
}

export default Service

