import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  removeItem,
  selectCartItems,
  selectTotalQuantity,
  updateQuantity,
} from './CartSlice.jsx'
import { formatPrice } from './formatPrice.js'

function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch()
  const items = useSelector(selectCartItems)
  const totalQuantity = useSelector(selectTotalQuantity)
  const [showCheckoutNotice, setShowCheckoutNotice] = useState(false)

  const calculateTotalCost = (item) => item.price * item.quantity

  const calculateTotalAmount = () =>
    items.reduce((total, item) => total + calculateTotalCost(item), 0)

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))
  }

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))
    } else {
      dispatch(removeItem(item.id))
    }
  }

  const handleRemove = (item) => {
    dispatch(removeItem(item.id))
  }

  const handleCheckoutShopping = () => {
    setShowCheckoutNotice(true)
  }

  const handleContinueShopping = () => {
    onContinueShopping()
  }

  if (items.length === 0) {
    return (
      <main className="page empty-cart">
        <h1>Your cart is empty</h1>
        <p>Total plants: 0 · Total cost: {formatPrice(0)}</p>
        <button type="button" className="button" onClick={handleContinueShopping}>
          Continue Shopping
        </button>
      </main>
    )
  }

  return (
    <main className="page cart-container">
      <h1>Shopping cart</h1>
      <div className="cart-layout">
        <ul className="cart-items">
          {items.map((item) => (
            <li className="cart-item" key={item.id}>
              <img className="cart-item-image" src={item.image} alt={item.name} width="120" height="120" />
              <div className="cart-item-info">
                <h2 className="cart-item-name">{item.name}</h2>
                <p className="cart-item-cost">{formatPrice(item.price)} each</p>
                <div className="quantity">
                  <button
                    type="button"
                    aria-label={`Decrease quantity of ${item.name}`}
                    onClick={() => handleDecrement(item)}
                  >
                    -
                  </button>
                  <span className="quantity-value">{item.quantity}</span>
                  <button
                    type="button"
                    aria-label={`Increase quantity of ${item.name}`}
                    onClick={() => handleIncrement(item)}
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="cart-item-end">
                <p className="cart-item-total">Total: {formatPrice(calculateTotalCost(item))}</p>
                <button
                  type="button"
                  className="cart-item-delete"
                  aria-label={`Delete ${item.name}`}
                  onClick={() => handleRemove(item)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>

        <aside className="summary" aria-label="Order summary">
          <dl>
            <div>
              <dt>Total plants</dt>
              <dd className="total-quantity">{totalQuantity}</dd>
            </div>
            <div>
              <dt>Total cart amount</dt>
              <dd className="total-cost">{formatPrice(calculateTotalAmount())}</dd>
            </div>
          </dl>
          <button type="button" className="button" onClick={handleCheckoutShopping}>
            Checkout
          </button>
          <button type="button" className="button button-outline" onClick={handleContinueShopping}>
            Continue Shopping
          </button>
          <p className="notice" role="status">
            {showCheckoutNotice && 'Checkout is coming soon. You have not been charged.'}
          </p>
        </aside>
      </div>
    </main>
  )
}

export default CartItem
