import { useEffect, useState } from 'react'
import AboutUs from './AboutUs.jsx'
import Header from './Header.jsx'
import ProductList from './ProductList.jsx'
import CartItem from './CartItem.jsx'
import './App.css'

// Pages live at #/, #/plants and #/cart, so the browser's back button works.
const getPage = () => window.location.hash.replace(/^#\/?/, '')

function App() {
  const [showProductList, setShowProductList] = useState(getPage() === 'plants')
  const [showCart, setShowCart] = useState(getPage() === 'cart')

  useEffect(() => {
    const handleHashChange = () => {
      setShowProductList(getPage() === 'plants')
      setShowCart(getPage() === 'cart')
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const handleGetStartedClick = () => {
    setShowProductList(true)
    window.location.hash = '#/plants'
  }

  if (showProductList) {
    return (
      <>
        <Header page="plants" />
        <ProductList />
      </>
    )
  }

  if (showCart) {
    return (
      <>
        <Header page="cart" />
        <CartItem />
      </>
    )
  }

  return (
    <main className="app-container landing">
      <div className="landing-content">
        <h1>Welcome to Paradise Nursery</h1>
        <AboutUs />
        <button type="button" className="button button-light" onClick={handleGetStartedClick}>
          Get Started
        </button>
      </div>
    </main>
  )
}

export default App
