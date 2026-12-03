import { addToCart } from '../src/utils'
import { useState } from 'react'
import { MyMessage } from './MyMessage'

export const ProductCard = ({ product, categId, refreshCart }) => {

    const [message, setMessage] = useState("")

    const handleAddToCart = () => {
        addToCart(product.id, 1).then(data => {
            refreshCart()
            setMessage(data.msg)
        })
    }

    return (
        <div className='card bg-base-100 shadow-md w-64'>

            <img src={product.thumbnail ? product.thumbnail : "/placeholder.png"}
                className="w-full h-48 object-contain p-2" /> 

            <div className='card-body'>

                <div className="flex justify-between items-center">
                    <span className="font-semibold">
                        {product.title}
                    </span>
                    <span className="text-purple-600 text-xs">
                        {product.brand}
                    </span>
                </div>

                <span className='text-sm'>
                    {product.description}
                </span>

                {categId === undefined && (
                    <span className="text-sm text-gray-500">
                        {product.category_name}
                    </span>
                )}

                <div className='flex justify-between items-center text-sm mt-auto'>
                    <span>Price: {product.price}$</span>
                    <span className='text-purple-600'>
                        Rating: {product.rating}
                    </span>
                </div>

                <div className='flex justify-end'>
                    <button
                        onClick={handleAddToCart}
                        className='btn btn-primary'
                    >
                        Kosárba
                    </button>
                </div>

                <MyMessage
                    message={message}
                    setMessage={setMessage}
                />

            </div>
        </div>
    )
}