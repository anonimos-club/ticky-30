"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { useCart } from "@/contexts/cart-context"
import { Search, User, ShoppingCart, Menu, Minus, Plus, Trash2, ArrowLeft } from "lucide-react"

export default function CartPage() {
  const { items, totalItems, updateQuantity, removeItem } = useCart()

  const originalPrice = 56.0

  const checkoutUrls = {
    1: "https://pay.tarifapagamento-agora.shop/N1nVZpYmXwVGlM6",
    2: "https://pay.tarifapagamento-agora.shop/xQBPZvRmXw6ZmVq",
    3: "https://pay.tarifapagamento-agora.shop/DPXw3XemNaBZzmp",
    4: "https://pay.tarifapagamento-agora.shop/mwK436dKlBMGQ8b",
    5: "https://pay.tarifapagamento-agora.shop/2wq7Gr7BXEVgBAN",
    6: "https://pay.tarifapagamento-agora.shop/BNjzgPlLDLJgM78",
    7: "https://pay.tarifapagamento-agora.shop/2wq7Gr7BXB1gBAN",
    8: "https://pay.tarifapagamento-agora.shop/6YQPgjneXeAgpxz",
    9: "https://pay.tarifapagamento-agora.shop/5pjw3RnLlLN32lQ",
    10: "https://pay.tarifapagamento-agora.shop/521rZJzLWLQZeaX",
  }

  const increaseQuantity = (id: string, currentQuantity: number) => {
    if (currentQuantity < 10) {
      updateQuantity(id, currentQuantity + 1)
    }
  }

  const decreaseQuantity = (id: string, currentQuantity: number) => {
    if (currentQuantity > 1) {
      updateQuantity(id, currentQuantity - 1)
    }
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const getCheckoutUrl = () => {
    const totalQuantity = Math.min(totalItems, 10)
    return checkoutUrls[totalQuantity as keyof typeof checkoutUrls] || checkoutUrls[1]
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="text-center py-2 px-4" style={{ backgroundColor: "#c1daf3" }}>
        <p className="text-sm font-medium text-gray-800">Frete grátis para todo o Brasil</p>
      </div>

      {/* Header */}
      <header className="bg-blue-100 border-b border-blue-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Mobile menu button */}
            <div className="md:hidden">
              <Menu className="h-6 w-6 text-gray-700 cursor-pointer" />
            </div>

            {/* Desktop navigation - hidden on mobile */}
            <nav className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-700 hover:text-gray-900 font-medium">
                Início
              </Link>
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">
                Comprar
              </a>
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">
                Contato
              </a>
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">
                A Ticky
              </a>
            </nav>

            {/* Logo - centered on mobile, left-aligned on desktop */}
            <div className="flex items-center md:absolute md:left-1/2 md:transform md:-translate-x-1/2">
              <Link href="/">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-vzbW9A6hheeCOmF69yhgzzTcU6sYRc.png"
                  alt="Ticky"
                  className="h-10 cursor-pointer"
                />
              </Link>
            </div>

            {/* Right side icons */}
            <div className="flex items-center space-x-4">
              <Search className="h-5 w-5 text-gray-700 cursor-pointer" />
              <div className="hidden md:block">
                <User className="h-5 w-5 text-gray-700 cursor-pointer" />
              </div>
              <Link href="/cart" className="relative">
                <ShoppingCart className="h-5 w-5 text-gray-700 cursor-pointer hover:text-gray-900 transition-colors" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                    {totalItems}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Cart Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back button and title */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Voltar
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">CARRINHO</h1>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg mb-4">Seu carrinho está vazio</p>
            <Link href="/">
              <Button className="bg-black text-white hover:bg-gray-800">Continuar Comprando</Button>
            </Link>
          </div>
        ) : (
          <>
            {items.map((item) => (
              <Card key={item.id} className="p-6 mb-6">
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Product Image */}
                  <div className="w-full md:w-32 h-32 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-semibold text-gray-900 pr-4">{item.name}</h3>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-gray-400 hover:text-red-500"
                        onClick={() => removeItem(item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      {/* Price */}
                      <div className="flex items-center gap-3">
                        <span className="text-gray-500 line-through text-sm">
                          R$ {originalPrice.toFixed(2).replace(".", ",")}
                        </span>
                        <span className="text-xl font-bold text-gray-900">
                          R$ {item.price.toFixed(2).replace(".", ",")}
                        </span>
                      </div>

                      {/* Quantity Selector */}
                      <div className="flex items-center space-x-3">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => decreaseQuantity(item.id, item.quantity)}
                          className="h-10 w-10 p-0 bg-transparent"
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="text-lg font-medium min-w-[2rem] text-center">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => increaseQuantity(item.id, item.quantity)}
                          className="h-10 w-10 p-0 bg-transparent"
                          disabled={item.quantity >= 10}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Item Total */}
                    <div className="mt-4 text-right">
                      <span className="text-lg font-bold text-gray-900">
                        R$ {(item.price * item.quantity).toFixed(2).replace(".", ",")}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}

            {/* Cart Summary */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="flex justify-between items-center mb-6">
                <span className="text-xl font-bold text-gray-900">SUBTOTAL</span>
                <span className="text-xl font-bold text-gray-900">R$ {subtotal.toFixed(2).replace(".", ",")}</span>
              </div>

              <Button
                className="w-full bg-black text-white hover:bg-gray-800 py-4 text-lg font-medium rounded-full"
                onClick={() => window.open(getCheckoutUrl(), "_blank")}
              >
                COMPRAR AGORA
              </Button>

              <p className="text-center text-sm text-gray-500 mt-4">Impostos e frete no checkout</p>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
