import { useCart } from './useCart'
import { useToastContext } from '../contexts/ToastContext'

/**
 * Custom hook that combines cart functionality with toast notifications
 */
export function useCartWithToast() {
  const cart = useCart()
  const { showToast } = useToastContext()

  const addItemWithToast = (item) => {
    cart.addItem(item)
    const itemName = item.name || 'Item'
    const quantity = item.quantity || 1
    showToast(
      `${quantity > 1 ? `${quantity}x ` : ''}${itemName} added to cart!`,
      'success',
      3000
    )
  }

  return {
    ...cart,
    addItem: addItemWithToast,
  }
}

