import React from 'react'
import { useParams } from 'react-router'
import { useState, useEffect } from 'react'
import { getProductsByCategory, addToCart } from '../src/utils'

export const Products = () => {

  const { categId } = useParams()

  const [products, setProducts] = useState([])

  useEffect(() => {
    getProductsByCategory(categId).then(data => setProducts(data))
  }, [categId])

  console.log(products)

  console.log(categId)

  return (
    <div className="flex flex-wrap justify-center gap-4 p-4 max-w-6xl mx-auto">
      {products.map((product) => {
        return (
          <div key={product.id} className='card bg-base-100 shadow-md w-64'>
            <img className="w-full h-48 object-contain p-2" src={product.thumbnail} />
            <div className='card-body'>
              <div className="flex justify-between items-center">
                <span className="font-semibold">{product.title}</span>
                <span className="text-purple-600 text-xs">{product.brand}</span>
              </div>
              <span className='text-sm'>{product.description}</span>
              <div className='flex justify-between items-center text-sm mt-auto'>
                <span>Price: {product.price}$</span>
                <span className='text-purple-600'>Rating: {product.rating}</span>
              </div>
              <div className='flex justify-end'>
                <button onClick={() => addToCart(product.id, 1).then(data => console.log(data))} className='btn btn-primary'>
                  Kosárba
                </button>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

