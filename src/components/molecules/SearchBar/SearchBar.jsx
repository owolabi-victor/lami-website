import { useState } from 'react'
import Input from '../../atoms/Input'

/**
 * SearchBar component - Search input with functionality
 */
function SearchBar({ onSearch, placeholder = 'Search products...', className = '' }) {
  const [searchTerm, setSearchTerm] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch && onSearch(searchTerm)
  }

  return (
    <form onSubmit={handleSubmit} className={className}>
      <Input
        type="text"
        placeholder={placeholder}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full"
      />
    </form>
  )
}

export default SearchBar
