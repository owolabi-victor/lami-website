import PropTypes from 'prop-types'

/**
 * Icon component - Reusable icon atom
 * Placeholder for icon implementation
 * Can be replaced with react-icons or custom SVG components
 */
function Icon({ name, size = 24, className = '', ...props }) {
  // Placeholder implementation
  // Replace with actual icon library (e.g., react-icons)
  return (
    <span
      className={`inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      {...props}
    >
      {name}
    </span>
  )
}

Icon.propTypes = {
  name: PropTypes.string.isRequired,
  size: PropTypes.number,
  className: PropTypes.string,
}

export default Icon
