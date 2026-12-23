import { useDispatch, useSelector } from 'react-redux'
import { addItem, selectCartItems } from './CartSlice.jsx'
import { formatPrice } from './formatPrice.js'
import plantCategories from './plants.js'

function ProductList() {
  const dispatch = useDispatch()
  const cartItems = useSelector(selectCartItems)
  const isInCart = (id) => cartItems.some((item) => item.id === id)

  return (
    <main className="page">
      <h1>Our plants</h1>
      {plantCategories.map(({ category, plants }) => (
        <section className="category" key={category}>
          <h2>{category}</h2>
          <ul className="product-grid">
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
                    disabled={isInCart(plant.id)}
                    aria-label={`${isInCart(plant.id) ? 'Added to Cart' : 'Add to Cart'}: ${plant.name}`}
                    onClick={() => dispatch(addItem(plant))}
                  >
                    {isInCart(plant.id) ? 'Added to Cart' : 'Add to Cart'}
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
  )
}

export default ProductList
