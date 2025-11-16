import React, { useState } from "react"

interface Product {
  id: number
  name: string
  description: string
  price: number
  count?: number
}

const products: Product[] = [
  {
    id: 1,
    name: "Sleek Modern Chair",
    description: "Ergonomic design for maximum comfort",
    price: 129.99,
  },
  {
    id: 2,
    name: "Wireless Bluetooth Headphones",
    description: "Immersive audio experience with noise cancellation",
    price: 89.99,
  },
  {
    id: 3,
    name: "Smart Fitness Watch",
    description: "Track your health and fitness goals",
    price: 199.99,
  },
]

const ECommerceMarketplace: React.FC = () => {
  const [cartItems, setCartItems] = useState<Product[]>([])

  const addToCart = (product: Product) => {
    const existingItem = cartItems.find((item) => item.id === product.id)
    if (existingItem) {
      cartItems.map((item) =>
        item.id === product.id
          ? { ...item, count: (item.count || 1) + 1 }
          : item
      )
      setCartItems([...cartItems])
    } else {
      setCartItems([...cartItems, { ...product, count: 1 }])
    }
  }

  const calculteTotal = () => {
    return cartItems.reduce(
      (total, item) => total + item.price * (item.count || 1),
      0
    )
  }
  return (
    <>
      <h1>Marketplace - useState</h1>
      <div>
        <div>
          {products.map((product) => (
            <div
              key={product.id}
              style={{
                border: "1px solid #ccc",
                margin: "10px",
                padding: "10px",
              }}
            >
              <h2>{product.name}</h2>
              <p>{product.description}</p>
              <p>Price: ${product.price.toFixed(2)}</p>
              <button onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
          ))}
          <div>
            <h2>Shopping Cart</h2>
            {cartItems.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              <ul>
                {cartItems.map((item) => (
                  <li key={item.id}>
                    {item.name} - Quantity: {item.count} - Subtotal: $
                    {(item.price * (item.count || 1)).toFixed(2)}
                  </li>
                ))}
              </ul>
            )}
            <h3>Total: ${calculteTotal().toFixed(2)}</h3>
          </div>
        </div>
      </div>
    </>
  )
}

export default ECommerceMarketplace
