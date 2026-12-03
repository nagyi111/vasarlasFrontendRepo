import React from 'react'
import { useParams } from 'react-router'
import { useState, useEffect } from 'react'
import { getProductsByCategory, addToCart, getProduct, searchProducts } from '../src/utils'
import { SearchForm } from '../components/SearchForm'
import { useCart } from '../src/CartContext'
import { ProductCard } from '../components/ProductCard'

export const Products = () => {


  const { categId } = useParams()

  const [products, setProducts] = useState([])
  const [searchText, setSearchText] = useState("")
  const [hasSearched, setHasSearched] = useState(false)
  const [searchError, setSearchError] = useState("")

  const { refreshCart } = useCart()

  useEffect(() => {
    setSearchText("")
    setHasSearched(false)
    setSearchError("")

    if (categId !== undefined) {
      getProductsByCategory(categId)
        .then(data => setProducts(data))
    } else {
      getProduct()
        .then(data => setProducts(data))
    }
  }, [categId])

  const handleSearch = () => {
    if (searchText.trim() === "") {
      return
    }

    setSearchError("")

    searchProducts(searchText.trim()).then(data => {
      setProducts(data)
      setHasSearched(true)
    }).catch(error => {
      setSearchError(error.message)
    })
  }

  const clearSearch = () => {
    setSearchText("")
    setHasSearched(false)
    setSearchError("")

    getProduct().then(data => setProducts(data))
  }

  console.log(products)

  console.log(categId)

  return (
    <div className="flex flex-wrap justify-center gap-4 p-4 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-center w-full">
        {categId === undefined ? "Összes termék" : products[0]?.category_name}
      </h1>
      {categId === undefined && (
        <SearchForm searchText={searchText} setSearchText={setSearchText} handleSearch={handleSearch}
          clearSearch={clearSearch}
        />
      )}
      {categId === undefined &&
        hasSearched &&
        products.length === 0 && (
          <p className="text-center w-full">
            Nincs találat!
          </p>
        )
      }
      {searchError !== "" && (
        <div className="alert alert-error">
          {searchError}
        </div>
      )}
      {products.map(product => (
        <ProductCard key={product.id}
          product={product}
          categId={categId}
          refreshCart={refreshCart}
        />
      ))}

    </div>
  )
}

