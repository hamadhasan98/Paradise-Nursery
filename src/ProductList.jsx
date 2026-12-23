import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import CartItem from './CartItem.jsx'
import { addItem, selectCartItems } from './CartSlice.jsx'
import { formatPrice } from './formatPrice.js'

const plantsArray = [
  {
    category: 'Leafy Plants',
    plants: [
      { id: 'snake-plant', name: 'Snake Plant', price: 15, image: './images/snake-plant.jpg', description: 'Upright, gold-edged leaves that cope well with low light.' },
      { id: 'spider-plant', name: 'Spider Plant', price: 12, image: './images/spider-plant.jpg', description: 'Arching striped leaves, at home on a shelf or in a hanging pot.' },
      { id: 'peace-lily', name: 'Peace Lily', price: 18, image: './images/peace-lily.jpg', description: 'Glossy leaves and white blooms. Droops when it wants water.' },
      { id: 'boston-fern', name: 'Boston Fern', price: 20, image: './images/boston-fern.jpg', description: 'Full, feathery fronds that love a humid bathroom.' },
      { id: 'monstera', name: 'Monstera', price: 28, image: './images/monstera.jpg', description: 'Big, split leaves that make a statement in any room.' },
      { id: 'rubber-plant', name: 'Rubber Plant', price: 24, image: './images/rubber-plant.jpg', description: 'Broad, dark burgundy leaves on a tall, upright stem.' },
    ],
  },
  {
    category: 'Fragrant Plants',
    plants: [
      { id: 'lavender', name: 'Lavender', price: 14, image: './images/lavender.jpg', description: 'Calming scent and purple flowers for your sunniest spot.' },
      { id: 'jasmine', name: 'Arabian Jasmine', price: 19, image: './images/jasmine.jpg', description: 'Sweetly scented white flowers on a climbing plant.' },
      { id: 'rosemary', name: 'Rosemary', price: 11, image: './images/rosemary.jpg', description: 'A woody herb for a bright windowsill and the kitchen.' },
      { id: 'mint', name: 'Mint', price: 8, image: './images/mint.jpg', description: 'Fast-growing and fresh. Keep the soil moist and pick often.' },
      { id: 'gardenia', name: 'Gardenia', price: 22, image: './images/gardenia.jpg', description: 'Creamy white flowers with a rich, sweet perfume.' },
      { id: 'basil', name: 'Basil', price: 7, image: './images/basil.jpg', description: 'Aromatic leaves for the kitchen. Likes sun and regular water.' },
    ],
  },
  {
    category: 'Easy-Care Plants',
    plants: [
      { id: 'aloe-vera', name: 'Aloe Vera', price: 13, image: './images/aloe-vera.jpg', description: 'Thick, spiky leaves that store their own water.' },
      { id: 'echeveria', name: 'Black Prince Echeveria', price: 10, image: './images/echeveria.jpg', description: 'A compact succulent with dark, pointed rosettes.' },
      { id: 'jade-plant', name: 'Jade Plant', price: 16, image: './images/jade-plant.jpg', description: 'Grows slowly into a small tree and can live for decades.' },
      { id: 'zz-plant', name: 'ZZ Plant', price: 25, image: './images/zz-plant.jpg', description: 'Shiny leaflets, and happy to be forgotten for weeks.' },
      { id: 'haworthia', name: 'Haworthia', price: 9, image: './images/haworthia.jpg', description: 'A small, spiky rosette that fits on any windowsill.' },
      { id: 'cast-iron-plant', name: 'Cast Iron Plant', price: 21, image: './images/cast-iron-plant.jpg', description: 'Tough, deep green leaves that put up with shade and neglect.' },
    ],
  },
]

const isCartUrl = () => window.location.hash === '#/cart'

// Shows the navbar on both pages, with either the plants or the cart below it.
function ProductList({ onHomeClick }) {
  const dispatch = useDispatch()
  const cartItems = useSelector(selectCartItems)
  const [showCart, setShowCart] = useState(isCartUrl)

  // Keeps the page in step with the browser's back and forward buttons.
  useEffect(() => {
    const handleHashChange = () => setShowCart(isCartUrl())
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const calculateTotalQuantity = () =>
    cartItems.reduce((total, item) => total + item.quantity, 0)
  const totalQuantity = calculateTotalQuantity()

  // true for each plant in the cart, so deleting a plant enables its button again
  const addedToCart = Object.fromEntries(cartItems.map((item) => [item.name, true]))

  const handleAddToCart = (plant) => dispatch(addItem(plant))
  // The navbar links update the URL; these handlers switch the page.
  const handleHomeClick = () => onHomeClick()
  const handlePlantsClick = () => setShowCart(false)
  const handleCartClick = () => setShowCart(true)
  const handleContinueShopping = () => {
    setShowCart(false)
    window.location.hash = '#/plants'
  }

  return (
    <>
      <header className="navbar">
        <a className="brand" href="#/" onClick={handleHomeClick}>
          <img src="./favicon.svg" alt="" width="32" height="32" />
          <span>Paradise Nursery</span>
        </a>
        <nav aria-label="Main">
          <a href="#/" onClick={handleHomeClick}>
            Home
          </a>
          <a
            href="#/plants"
            aria-current={showCart ? undefined : 'page'}
            onClick={handlePlantsClick}
          >
            Plants
          </a>
          <a
            className="cart-link"
            href="#/cart"
            aria-current={showCart ? 'page' : undefined}
            aria-label={`Cart, ${totalQuantity} ${totalQuantity === 1 ? 'item' : 'items'}`}
            onClick={handleCartClick}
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
            <span className="cart_quantity_count">{totalQuantity}</span>
          </a>
        </nav>
      </header>

      {showCart ? (
        <CartItem onContinueShopping={handleContinueShopping} />
      ) : (
        <main className="page">
          <h1>Our plants</h1>
          {plantsArray.map(({ category, plants }) => (
            <section className="category" key={category}>
              <h2>{category}</h2>
              <ul className="product-list">
                {plants.map((plant) => (
                  <li className="product-card" key={plant.id}>
                    <img src={plant.image} alt={plant.name} width="600" height="600" loading="lazy" />
                    <div className="product-details">
                      <h3>{plant.name}</h3>
                      <p className="price">{formatPrice(plant.price)}</p>
                      <p className="description">{plant.description}</p>
                      <button
                        type="button"
                        className="button"
                        disabled={addedToCart[plant.name]}
                        aria-label={`${addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}: ${plant.name}`}
                        onClick={() => handleAddToCart(plant)}
                      >
                        {addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <p className="credits">
            <a href="./credits.html">Photo credits</a>
          </p>
        </main>
      )}
    </>
  )
}

export default ProductList
