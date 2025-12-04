import PropTypes from 'prop-types'

/**
 * Button component - Reusable button atom
 * @param {object} props - Component props
 * @param {string} props.variant - Button variant (primary, secondary, outline)
 * @param {string} props.size - Button size (sm, md, lg)
 * @param {React.ReactNode} props.children - Button content
 */
function Button({ variant = 'primary', size = 'md', children, className = '', ...props }) {
  const baseStyles = 'font-medium rounded-lg transition-colors duration-200'
  
  const variantStyles = {
    primary: 'bg-primary text-white hover:bg-primary-800 hover:shadow-lg transform hover:scale-105',
    secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white',
    accent: 'bg-accent text-white hover:bg-accent-500 hover:shadow-lg transform hover:scale-105',
  }
  
  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

Button.propTypes = {
  variant: PropTypes.oneOf(['primary', 'secondary', 'outline', 'accent']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
}

export default Button
