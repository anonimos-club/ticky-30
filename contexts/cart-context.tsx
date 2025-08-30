"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  image: string
}

interface CartContextType {
  items: CartItem[]
  totalItems: number
  addItem: (item: CartItem) => void
  updateQuantity: (id: string, quantity: number) => void
  removeItem: (id: string) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    const savedCart = localStorage.getItem("ticky-cart")
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart)
        setItems(parsedCart)
      } catch (error) {
        console.error("Error loading cart from localStorage:", error)
      }
    }
    setIsInitialized(true)
  }, [])

  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem("ticky-cart", JSON.stringify(items))
    }
  }, [items, isInitialized])

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)

  const addItem = (newItem: CartItem) => {
    setItems((prev) => {
      const existingItem = prev.find((item) => item.id === newItem.id)
      if (existingItem) {
        return prev.map((item) =>
          item.id === newItem.id ? { ...item, quantity: item.quantity + newItem.quantity } : item,
        )
      }
      return [...prev, newItem]
    })
  }

  const updateQuantity = (id: string, quantity: number) => {
    const limitedQuantity = Math.max(0, Math.min(quantity, 10))
    setItems((prev) => {
      const existingItem = prev.find((item) => item.id === id)
      if (existingItem) {
        return prev.map((item) => (item.id === id ? { ...item, quantity: limitedQuantity } : item))
      }
      const newItem: CartItem = {
        id,
        name: "Pirulito Zero Açúcar - Sabor Algodão Doce - Pack 4 Pouches (16 Unidades)",
        price: 36.0,
        quantity: limitedQuantity,
        image:
          "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/TCK-ALG-004.MAIN%20%281%29-MITMuj2vGfdMHA8JgmtF7zudSEk5pX.webp",
      }
      return [...prev, newItem]
    })
  }

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const clearCart = () => {
    setItems([])
  }

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
