// src/app/page.tsx
import { LoginButton } from "@/components/LoginButton"
import Link from 'next/link'


export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-10">
      <h1 className="text-3xl font-bold mb-6">🏛️ AntiqueHub</h1>
      <LoginButton />
    </main>
  )
  async function getProducts() {
  const res = await fetch('http://localhost:3000/products', { cache: 'no-store' })
  if (!res.ok) throw new Error('Falha ao carregar produtos')
  return res.json()
}

export default async function ProductsPage() {
  const products = await getProducts()

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6">Produtos Disponíveis</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product: any) => (
          <div key={product.id} className="border rounded-lg p-4 shadow hover:shadow-lg transition">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-48 object-cover rounded"
            />
            <h3 className="font-bold mt-2">{product.name}</h3>
            <p className="text-sm text-gray-600 line-clamp-2">{product.description}</p>
            <p className="font-bold text-lg mt-2">R$ {product.price.toFixed(2)}</p>
            <button className="w-full bg-amber-700 text-white py-2 rounded mt-4 hover:bg-amber-800 transition">
              Comprar
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
}