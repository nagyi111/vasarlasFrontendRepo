import React from 'react'
import { useState, useEffect } from 'react'
import { getCart, updateQuantity, deleteProduct, getCartTotal, deleteCart } from '../src/utils'
import { useNavigate } from 'react-router'
import { MyMessage } from '../components/MyMessage'
import { useCart } from '../src/CartContext'

export const Cart = () => {

  const { cart, refreshCart } = useCart()
  const [total, setTotal] = useState(0)
  const [message, setMessage] = useState("")

  console.log(cart)

  useEffect(() => {
    getCartTotal().then(data => setTotal(data[0].vegosszeg ?? 0))
  }, [])

  console.log(total)

  const handleQuantity = (productId, change) => {
    updateQuantity(productId, change).then(data => {
        refreshCart()
        handleTotal()
        setMessage(data.msg)
    })
}

  const handleDelete = (productId) => {
    deleteProduct(productId).then(data => {
        refreshCart()
        handleTotal()
        setMessage(data.msg)
    })
}

  const handleTotal = () => {
    getCartTotal().then(data => setTotal(data[0].vegosszeg ?? 0))
  }

  const handleOrder = () => {
    deleteCart().then(() => {
        refreshCart()
        handleTotal()
        setMessage("Köszönjük a rendelését!")
    })
}

  const navigate = useNavigate()

  return (
    <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-xl font-bold text-center mb-8">Kosár</h1>

        <div className="bg-white p-6 flex flex-col gap-6">
            {cart.map(product => (
                <div key={product.product_id} className="grid grid-cols-4 items-center gap-4">
                    <img src={product.thumbnail} className="w-24 h-24 object-contain bg-gray-100 rounded-md" />

                    <div className="flex flex-col">
                        <span className="font-medium">{product.title}</span>
                        <button onClick={() => handleDelete(product.product_id)} className="text-red-500 text-left">✕</button>
                    </div>

                    <div className="flex items-center justify-center">
                        <button onClick={() => handleQuantity(product.product_id, -1)} className="btn btn-sm bg-gray-200">-</button>
                        <span className="px-3">{product.quantity}</span>
                        <button onClick={() => handleQuantity(product.product_id, 1)} className="btn btn-sm bg-gray-200">+</button>
                    </div>

                    <span className="text-right">${product.egysegar}</span>
                </div>
            ))}

            <div className="flex justify-between items-center border-t border-gray-200 pt-4">
                <span>Total</span>
                <span className="text-2xl font-bold">${total}</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
                <button className="btn bg-gray-900 text-white" onClick={() => navigate("/products")}>← Vásárlás folytatása</button>
                <button className="btn bg-gray-900 text-white" onClick={handleOrder} disabled={cart.length === 0}>Megrendelés →</button>
            </div>

            {cart.length === 0 && message === "" && (
                <p className="text-center">A kosár üres!</p>
            )}

            <MyMessage message={message} setMessage={setMessage} />
        </div>
    </div>
)
}

