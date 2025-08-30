"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Search,
  User,
  ShoppingCart,
  Instagram,
  Music,
  ArrowRight,
  Menu,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
} from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useCart } from "@/contexts/cart-context"
import Link from "next/link"

export default function ProductPage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const router = useRouter()
  const { totalItems, updateQuantity } = useCart()

  const productImages = [
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/TCK-ALG-004.MAIN%20%281%29-MITMuj2vGfdMHA8JgmtF7zudSEk5pX.webp",
      alt: "Pack 4 Pouches - Algodão Doce",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Design_sem_nome_3-VuaWBdhhOmj8AkTpqapkLZH08d0LDe.webp",
      alt: "Embalagem Individual - Algodão Doce",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ALGODAO-PRIMARIA-PACK-3YVifNPMgqwNcCw6J73odcAqDrzU5z.webp",
      alt: "4 Pirulitos Individuais",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Design_sem_nome-OucAEYDFvAY9mTnuoQ5upVMOoIEv6E.webp",
      alt: "Características do Produto",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bala_ticky-NqUX3yQveA4KgsbLexzkJecUlHQaKc.webp",
      alt: "Informação Nutricional e Ingredientes",
    },
  ]

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % productImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length)
  }

  const basePrice = 36.0

  const increaseQuantity = () => {
    if (quantity < 10) {
      const newQuantity = quantity + 1
      setQuantity(newQuantity)
      updateQuantity("pirulito-algodao-doce", newQuantity)
    }
  }

  const decreaseQuantity = () => {
    const newQuantity = quantity > 1 ? quantity - 1 : 1
    setQuantity(newQuantity)
    updateQuantity("pirulito-algodao-doce", newQuantity)
  }

  const addToCart = () => {
    updateQuantity("pirulito-algodao-doce", quantity)
    router.push("/cart")
  }

  const buyNow = () => {
    updateQuantity("pirulito-algodao-doce", quantity)
    router.push("/cart")
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="text-center py-2 px-4" style={{ backgroundColor: "#c1daf3" }}>
        <p className="text-sm font-medium text-gray-800">Frete grátis para todo o Brasil</p>
      </div>

      <header className="bg-blue-100 border-b border-blue-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="md:hidden">
              <Menu className="h-6 w-6 text-gray-700 cursor-pointer" />
            </div>

            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">
                Início
              </a>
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

            <div className="flex items-center md:absolute md:left-1/2 md:transform md:-translate-x-1/2">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-vzbW9A6hheeCOmF69yhgzzTcU6sYRc.png"
                alt="Ticky"
                className="h-10"
              />
            </div>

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

      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-4">
              <div className="relative aspect-square bg-gray-50 rounded-lg overflow-hidden">
                <div className="absolute top-4 left-4 z-10 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  38% OFF
                </div>

                <img
                  src={productImages[currentImageIndex].src || "/placeholder.svg"}
                  alt={productImages[currentImageIndex].alt}
                  className="w-full h-full object-contain"
                />

                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md transition-all"
                >
                  <ChevronLeft className="h-5 w-5 text-gray-700" />
                </button>

                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md transition-all"
                >
                  <ChevronRight className="h-5 w-5 text-gray-700" />
                </button>

                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/80 px-3 py-1 rounded-full text-sm font-medium">
                  {currentImageIndex + 1}/{productImages.length}
                </div>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {productImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      currentImageIndex === index
                        ? "border-pink-400 ring-2 ring-pink-200"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <img src={image.src || "/placeholder.svg"} alt={image.alt} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                Pirulito Zero Açúcar - Sabor Algodão Doce - Pack 4 Pouches (16 Unidades)
              </h1>

              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="text-gray-500 line-through text-lg">R$ 56,00</span>
                  <span className="text-2xl font-bold text-gray-900">
                    R$ {(basePrice * quantity).toFixed(2).replace(".", ",")}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Quantidade</label>
                  <div className="flex items-center space-x-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={decreaseQuantity}
                      className="h-10 w-10 p-0 bg-transparent"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="text-lg font-medium min-w-[2rem] text-center">{quantity}</span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={increaseQuantity}
                      disabled={quantity >= 10}
                      className="h-10 w-10 p-0 bg-transparent"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full py-3 text-lg border-gray-300 hover:bg-gray-50 bg-transparent"
                    onClick={addToCart}
                  >
                    Adicionar ao carrinho
                  </Button>
                  <Button className="w-full bg-black text-white hover:bg-gray-800 py-3 text-lg" onClick={buyNow}>
                    Compre já
                  </Button>
                </div>
              </div>

              <div className="space-y-3 text-gray-700">
                <div className="flex items-start space-x-2">
                  <span className="text-sm">•</span>
                  <span className="text-sm">Pirulito Zero Açúcar Sabor Algodão Doce.</span>
                </div>
                <div className="flex items-start space-x-2">
                  <span className="text-sm">•</span>
                  <span className="text-sm">Pack com 4 pouches, cada um com 4 unidades.</span>
                </div>
                <div className="flex items-start space-x-2">
                  <span className="text-sm">•</span>
                  <span className="text-sm">Doce, leve e viciante como você nunca viu.</span>
                </div>
                <div className="flex items-start space-x-2">
                  <span className="text-sm">•</span>
                  <span className="text-sm">Embalagem super cool, feita pra ir com você pra qualquer lugar.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Tem mais vindo por aí... quer saber mais? Inscreva-se!
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
            <Input type="email" placeholder="E-mail" className="flex-1 bg-white border-gray-300" />
            <Button className="bg-gray-800 text-white hover:bg-gray-700">
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex justify-center space-x-6 mt-8">
            <Instagram className="h-6 w-6 text-gray-700 cursor-pointer hover:text-gray-900" />
            <Music className="h-6 w-6 text-gray-700 cursor-pointer hover:text-gray-900" />
          </div>
        </div>
      </section>

      <footer className="bg-blue-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-sm text-gray-600">
            <p>© 2025, Ticky Com tecnologia da Shopify</p>
            <p className="mt-2">Política de privacidade</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
