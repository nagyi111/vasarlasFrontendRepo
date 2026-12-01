import React from 'react'
import { useState, useEffect } from 'react'
import { getCart, updateQuantity, deleteProduct, getCartTotal } from '../src/utils'
import { Link } from 'react-router'

export const Cart = () => {

  const [cart, setCart] = useState([])
  const [total, setTotal] = useState(0)

  useEffect(() => {
    getCart().then(data => setCart(data))
  }, [])

  console.log(cart)

  useEffect(() => {
    getCartTotal().then(data => setTotal(data[0].vegosszeg))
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
    getCartTotal().then(data => setTotal(data[0].vegosszeg))
  }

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
        <button>← Vásárlás folytatása</button>
        <button>Megrendelés →</button>
        </div>
      </div>
    </div>
  )
}

