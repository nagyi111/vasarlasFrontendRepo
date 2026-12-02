import React from 'react'
import { useState, useEffect } from 'react'
import { getCart, updateQuantity, deleteProduct, getCartTotal, deleteCart } from '../src/utils'
import { useNavigate } from 'react-router'
import { MyMessage } from '../components/MyMessage'

export const Cart = () => {

  const [cart, setCart] = useState([])
  const [total, setTotal] = useState(0)
  const [message, setMessage] = useState("")

  useEffect(() => {
    getCart().then(data => setCart(data))
  }, [])

  console.log(cart)

  useEffect(() => {
    getCartTotal().then(data => setTotal(data[0].vegosszeg ?? 0))
  }, [])

  console.log(total)

  const handleQuantity = (productId, change) => {
    updateQuantity(productId, change).then(() => {
      getCart().then(data => setCart(data))
      handleTotal()
    })
  }

  const handleDelete = (productId) => {
    deleteProduct(productId).then(() => {
      getCart().then(data => setCart(data))
      handleTotal()
    })
  }

  const handleTotal = () => {
    getCartTotal().then(data => setTotal(data[0].vegosszeg ?? 0))
  }

  const handleOrder = () => {
    deleteCart().then(() => {
      getCart().then((data) => setCart(data))
      handleTotal()
      setMessage("Köszönjük a rendelését!")
    })
  }

  const navigate = useNavigate()

  return (
    <div className="flex flex-col gap-4 p-6 max-w-2xl mx-auto">
      {cart.map((product) => {
        return (
          <div key={product.product_id} className='grid grid-cols-4 items-center gap-4'>
            <img src={product.thumbnail} className='w-full h-50 object-contain' />
            <div className='flex flex-col'>
              <span className='text-center'>{product.title}</span>
              <button onClick={() => handleDelete(product.product_id)} className="btn btn-ghost btn-sm text-red-500">
                ✕
              </button>
            </div>
            <div className='flex items-center justify-center gap-2'>
              <button onClick={() => handleQuantity(product.product_id, -1)} className='btn btn-sm'>-</button>
              <span>{product.quantity}</span>
              <button onClick={() => handleQuantity(product.product_id, 1)} className='btn btn-sm'>+</button>
            </div>
            <span>{product.egysegar}</span>
          </div>
        )
      })}
      <div className='flex flex-col'>
        <span>Total: {total}</span>
        <div className='grid grid-cols-2'>
          <button className='btn btn-neutral' onClick={() => navigate("/products")}>← Vásárlás folytatása</button>
          <button className='btn btn-neutral' onClick={() => handleOrder()} disabled={cart.length === 0}>Megrendelés →</button>
        </div>
      </div>
      {cart.length === 0 && message === "" && (
        <p>A kosár üres!</p>
      )}
      <MyMessage message={message} setMessage={setMessage}/> 
    </div>
  )
}

