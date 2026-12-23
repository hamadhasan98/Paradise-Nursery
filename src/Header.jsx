import { useSelector } from 'react-redux'
import { selectTotalQuantity } from './CartSlice.jsx'

function Header({ page }) {
  const totalQuantity = useSelector(selectTotalQuantity)

  return (
    <header className="header">
      <a className="brand" href="#/">
        <img src="./favicon.svg" alt="" width="32" height="32" />
        <span>Paradise Nursery</span>
      </a>
      <nav aria-label="Main">
        <a href="#/">Home</a>
        <a href="#/plants" aria-current={page === 'plants' ? 'page' : undefined}>
          Plants
        </a>
        <a
          className="cart-link"
          href="#/cart"
          aria-current={page === 'cart' ? 'page' : undefined}
          aria-label={`Shopping cart, ${totalQuantity} ${totalQuantity === 1 ? 'item' : 'items'}`}
        >
          <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
            <path
              d="M2 3h3l2.6 12.4a1.5 1.5 0 0 0 1.5 1.1h8.8a1.5 1.5 0 0 0 1.5-1.1L21.5 7H6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="9.5" cy="20.5" r="1.5" fill="currentColor" />
            <circle cx="17.5" cy="20.5" r="1.5" fill="currentColor" />
          </svg>
          <span className="cart-count">{totalQuantity}</span>
        </a>
      </nav>
    </header>
  )
}

export default Header
