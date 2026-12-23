# Paradise Nursery

A houseplant shop front end built with React, Redux Toolkit and Vite.

## Run it

```
npm install
npm run dev
```

`npm run build` writes a production build to `dist`.

## Structure

| File | Purpose |
| --- | --- |
| `src/App.jsx` | Chooses the page from the URL: `#/`, `#/plants` or `#/cart` |
| `src/LandingPage.jsx`, `src/AboutUs.jsx` | Landing page and company paragraph |
| `src/Header.jsx` | Navigation and the cart icon with its live count |
| `src/ProductList.jsx` | Product listing page |
| `src/CartItem.jsx` | Shopping cart page |
| `src/CartSlice.jsx`, `src/store.js` | Cart state: `addItem`, `removeItem`, `updateQuantity` |
| `src/plants.js` | Plant catalogue |

Photo sources and licenses are listed in `public/credits.html`.
