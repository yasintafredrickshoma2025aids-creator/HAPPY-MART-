import { Link, useParams } from 'react-router-dom'
import './Products.css'

const fallbackImage =
  'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22800%22 height=%22600%22 viewBox=%220 0 800 600%22%3E%3Crect width=%22800%22 height=%22600%22 fill=%22%23f1f5f9%22/%3E%3Cpath d=%22M300 390l90-100 70 75 55-60 105 115H180z%22 fill=%22%23cbd5e1%22/%3E%3Ccircle cx=%22510%22 cy=%22205%22 r=%2240%22 fill=%22%23cbd5e1%22/%3E%3C/svg%3E'

const products = [
  {
    id: 'backpack',
    name: 'Everyday Travel Backpack',
    price: 64.99,
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85',
    description:
      'A durable, thoughtfully organized backpack with padded shoulder straps, a roomy main compartment, and a dedicated laptop sleeve for everyday commutes and weekend trips.',
    category: 'Accessories',
  },
  {
    id: 'mens-casual-tshirt',
    name: "Men's Casual T-Shirt",
    price: 24.5,
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85',
    description:
      'A soft, breathable cotton tee with a comfortable everyday fit. Easy to layer and designed to pair with your favorite casual essentials.',
    category: 'Men',
  },
  {
    id: 'mens-cotton-jacket',
    name: "Men's Cotton Jacket",
    price: 89,
    image:
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85',
    description:
      'A versatile cotton-blend jacket with a clean silhouette and practical pockets, made for comfortable layering through changing seasons.',
    category: 'Men',
  },
  {
    id: 'womens-casual-shirt',
    name: "Women's Casual Shirt",
    price: 42,
    image:
      'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=900&q=85',
    description:
      'A relaxed, easy-to-style shirt crafted from a lightweight fabric. Wear it on its own or layer it for a polished everyday look.',
    category: 'Women',
  },
  {
    id: 'silver-bracelet',
    name: 'Sterling Silver Bracelet',
    price: 58,
    image:
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85',
    description:
      'A timeless silver-tone bracelet with an understated finish, designed to complement both everyday outfits and special occasions.',
    category: 'Jewelry',
  },
  {
    id: 'gold-ring',
    name: 'Classic Gold Ring',
    price: 76,
    image:
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85',
    description:
      'A refined gold-tone ring with a simple, versatile profile. Its classic design makes it an easy addition to any jewelry collection.',
    category: 'Jewelry',
  },
  {
    id: 'wireless-headphones',
    name: 'Wireless Headphones',
    price: 119.99,
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85',
    description:
      'Comfortable over-ear headphones with wireless listening, clear sound, and cushioned ear cups for music, calls, and travel.',
    category: 'Electronics',
  },
  {
    id: 'smart-watch',
    name: 'Smart Watch',
    price: 149,
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85',
    description:
      'A modern everyday watch with a crisp digital display, activity tracking, and convenient notifications to help keep you connected.',
    category: 'Electronics',
  },
]

const formatPrice = (price) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price)

function ProductImage({ product, className = '' }) {
  const handleImageError = (event) => {
    event.currentTarget.onerror = null
    event.currentTarget.src = fallbackImage
  }

  return (
    <img
      className={className}
      src={product.image}
      alt={product.name}
      onError={handleImageError}
    />
  )
}

function Products() {
  return (
    <main className="products-page">
      <header className="products-header">
        <p className="products-eyebrow">THE EVERYDAY EDIT</p>
        <h1>Products</h1>
        <p>
          Welcome to our collection. Discover thoughtfully selected essentials
          for your wardrobe, home, and everyday adventures.
        </p>
      </header>

      <section className="products-grid" aria-label="Product catalog">
        {products.map((product) => (
          <article className="product-card" key={product.id}>
            <Link
              className="product-card__image-link"
              to={`/products/${product.id}`}
              aria-label={`View details for ${product.name}`}
            >
              <ProductImage
                className="product-card__image"
                product={product}
              />
            </Link>
            <div className="product-card__content">
              <p className="product-card__category">{product.category}</p>
              <h2>{product.name}</h2>
              <p className="product-card__price">{formatPrice(product.price)}</p>
              <Link
                className="product-button"
                to={`/products/${product.id}`}
              >
                View Details
              </Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}

export function ProductDetails() {
  const { id } = useParams()
  const product = products.find((item) => item.id === id)

  if (!product) {
    return (
      <main className="products-page">
        <section className="product-not-found">
          <h1>Product not found</h1>
          <p>We couldn&apos;t find that item in the catalog.</p>
          <Link className="product-button" to="/products">
            Back to Products
          </Link>
        </section>
      </main>
    )
  }

  return (
    <main className="products-page">
      <article className="product-details">
        <ProductImage
          className="product-details__image"
          product={product}
        />
        <div className="product-details__content">
          <p className="products-eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="product-card__price">{formatPrice(product.price)}</p>
          <p className="product-details__description">{product.description}</p>
          <p className="product-details__category">
            <strong>Category:</strong> {product.category}
          </p>
          <Link className="product-button" to="/products">
            Back to Products
          </Link>
        </div>
      </article>
    </main>
  )
}

export default Products
