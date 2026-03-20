import { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext.jsx'

const CartContext = createContext()

export function CartProvider({ children }) {
  const { user } = useAuth()

  // ✅ Cart key is user-specific — har user ka alag cart
  const getCartKey = (u) => u?._id ? `wh_cart_${u._id}` : 'wh_cart_guest'

  const [cartItems, setCartItems] = useState(() => {
    try {
      const key = user?._id ? `wh_cart_${user._id}` : 'wh_cart_guest'
      return JSON.parse(localStorage.getItem(key) || '[]')
    } catch { return [] }
  })

  // ✅ Jab user change ho — us user ka cart load karo
  useEffect(() => {
    try {
      const key = getCartKey(user)
      const saved = JSON.parse(localStorage.getItem(key) || '[]')
      setCartItems(saved)
    } catch {
      setCartItems([])
    }
  }, [user?._id]) // user._id change hone par trigger

  // ✅ Save cart to localStorage whenever it changes
  useEffect(() => {
    const key = getCartKey(user)
    localStorage.setItem(key, JSON.stringify(cartItems))
  }, [cartItems, user?._id])

  const addToCart = (product, qty = 1) => {
    setCartItems(prev => {
      const existing = prev.find(i => i._id === product._id)
      if (existing) {
        return prev.map(i =>
          i._id === product._id
            ? { ...i, quantity: i.quantity + qty }
            : i
        )
      }
      return [...prev, { ...product, quantity: qty }]
    })
  }

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(i => i._id !== id))
  }

  const updateQuantity = (id, qty) => {
    if (qty <= 0) {
      removeFromCart(id)
    } else {
      setCartItems(prev =>
        prev.map(i => i._id === id ? { ...i, quantity: qty } : i)
      )
    }
  }

  const clearCart = () => setCartItems([])

  const cartCount = cartItems.reduce((s, i) => s + i.quantity, 0)
  const cartTotal = cartItems.reduce((s, i) => s + Number(i.price) * i.quantity, 0)
  const cartIsEmpty = cartItems.length === 0

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartCount,
      cartTotal,
      cartIsEmpty,
    }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)