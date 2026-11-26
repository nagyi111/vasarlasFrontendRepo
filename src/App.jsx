import React from 'react'
import './App.css'
import { Home } from '../pages/Home'
import { Products } from '../pages/Products'
import { Layout } from '../components/Layout'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { Cart } from '../pages/Cart'

const myRouter=createBrowserRouter([{
  path: '/',
  element: <Layout />,
  children : [
    {index:true, element: <Home />},
    {path:'products', element: <Products />},
    {path:'products/:categId', element: <Products />},
    {path: 'cart', element: <Cart />}
  ]
}])

export const App = () => {
  return (
    <RouterProvider router={myRouter} />
  )
}

