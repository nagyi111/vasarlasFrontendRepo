import { createContext, useState, useEffect, useContext } from 'react'
import { getCart } from './utils'

export const CartContext = createContext()

export const CartProvider = ({ children }) => {

    const [cart, setCart] = useState([])

    const refreshCart = () => {
        return getCart().then(data => setCart(data))
    }

    useEffect(() => {
        refreshCart()
    }, [])

    const cartCount = cart.reduce(
        (sum, product) => sum + Number(product.quantity), 0
    )

    return (
        <CartContext.Provider value={{ cart, setCart, refreshCart, cartCount}}>
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => {
    return useContext(CartContext)
}