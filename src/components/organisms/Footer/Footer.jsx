import { Link } from 'react-router-dom'

/**
 * Footer component - Site footer with links and information
 */
function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    needHelp: [
      { path: '/account', label: 'Your Account' },
      { path: '/returns', label: 'Returns Center' },
      { path: '/tracking', label: 'Order Tracking' },
      { path: '/orders', label: 'Order History' },
      { path: '/cart', label: 'Shopping Cart' },
      { path: '/purchase', label: 'Purchase' },
      { path: '/app', label: 'App Download' },
      { path: '/gift-card', label: 'Gift Card' },
      { path: '/service', label: 'Service Center' },
    ],
    information: [
      { path: '/support', label: 'Product Support' },
      { path: '/checkout', label: 'Checkout' },
      { path: '/license', label: 'License Policy' },
      { path: '/dispute', label: 'Submit a Dispute' },
      { path: '/locality', label: 'Locality' },
      { path: '/about', label: 'About us' },
      { path: '/policies', label: 'Policies & Rules' },
      { path: '/terms', label: 'Terms & Conditions' },
    ],
    company: [
      { path: '/about', label: 'About Us' },
      { path: '/careers', label: 'Careers' },
      { path: '/blog', label: 'Blog' },
      { path: '/dispute', label: 'Submit a Dispute' },
      { path: '/affiliate', label: 'Affiliate' },
      { path: '/contact', label: 'Contact Us' },
      { path: '/support', label: 'Support' },
    ],
  }

  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Contact Information */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Information</h4>
            <p className="text-gray-400 mb-2">You have any Questions? Call us 24x7</p>
            <p className="text-white font-semibold mb-4">+234 813 745 4245</p>
            <p className="text-gray-400 text-sm mb-2">
              1487 Rocky Horse Carrefour 1487<br />
              Rocky Horse Arlington, TX 16819 United
            </p>
            <p className="text-gray-400 text-sm mb-4">info@lamistyles.com</p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Facebook</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a>
            </div>
          </div>

          {/* Need Help */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Need Help</h4>
            <ul className="space-y-2">
              {footerLinks.needHelp.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Information</h4>
            <ul className="space-y-2">
              {footerLinks.information.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Details */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Company Details</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {currentYear} All Rights Reserved. Developed By CoderPlace</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
