import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  removeItem,
  selectCartItems,
  selectTotalCost,
  selectTotalQuantity,
  updateQuantity,
} from './CartSlice.jsx'
import { formatPrice } from './formatPrice.js'

function CartItem() {
  const dispatch = useDispatch()
  const items = useSelector(selectCartItems)
  const totalQuantity = useSelector(selectTotalQuantity)
  const totalCost = useSelector(selectTotalCost)
  const [showCheckoutNotice, setShowCheckoutNotice] = useState(false)

  if (items.length === 0) {
    return (
      <main className="page empty-cart">
        <h1>Your cart is empty</h1>
        <p>Total plants: 0 · Total cost: {formatPrice(0)}</p>
        <a className="button" href="#/plants">
          Continue Shopping
        </a>
      </main>
    )
  }

  const changeQuantity = (item, change) =>
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + change }))

  return (
    <main className="page">
      <h1>Shopping cart</h1>
      <div className="cart-layout">
        <ul className="cart-items">
          {items.map((item) => (
            <li className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} width="120" height="120" />
              <div className="cart-item-info">
                <h2>{item.name}</h2>
                <p>{formatPrice(item.price)} each</p>
                <div className="quantity">
                  <button
                    type="button"
                    aria-label={`Decrease quantity of ${item.name}`}
                    onClick={() => changeQuantity(item, -1)}
                  >
                    −
                  </button>
                  <span className="quantity-value">{item.quantity}</span>
                  <button
                    type="button"
                    aria-label={`Increase quantity of ${item.name}`}
                    onClick={() => changeQuantity(item, 1)}
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="cart-item-end">
                <p className="item-total">{formatPrice(item.price * item.quantity)}</p>
                <button
                  type="button"
                  className="delete"
                  aria-label={`Delete ${item.name}`}
                  onClick={() => dispatch(removeItem(item.id))}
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
              <dt>Total cost</dt>
              <dd className="total-cost">{formatPrice(totalCost)}</dd>
            </div>
          </dl>
          <button type="button" className="button" onClick={() => setShowCheckoutNotice(true)}>
            Checkout
          </button>
          <a className="button button-outline" href="#/plants">
            Continue Shopping
          </a>
          <p className="notice" role="status">
            {showCheckoutNotice && 'Checkout is coming soon. You have not been charged.'}
          </p>
        </aside>
      </div>
    </main>
  )
}

export default CartItem
