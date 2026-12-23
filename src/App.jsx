import { useEffect, useState } from 'react'
import LandingPage from './LandingPage.jsx'
import Header from './Header.jsx'
import ProductList from './ProductList.jsx'
import CartItem from './CartItem.jsx'

// Pages live at #/, #/plants and #/cart, so the browser's back button works.
const getPage = () => window.location.hash.replace(/^#\/?/, '')

function App() {
  const [page, setPage] = useState(getPage)

  useEffect(() => {
    const handleHashChange = () => {
      setPage(getPage())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  if (page !== 'plants' && page !== 'cart') return <LandingPage />

  return (
    <>
      <Header page={page} />
      {page === 'plants' ? <ProductList /> : <CartItem />}
    </>
  )
}

export default App
