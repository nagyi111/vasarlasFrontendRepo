import React from 'react'
import { getCategories } from '../src/utils'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { CategoryCard } from '../components/CategoryCard'

export const Home = () => {

  const [categories, setCategories] = useState([])

  useEffect(() => {
    getCategories().then(data => setCategories(data))
  }, [])

  console.log(categories)

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-w-5xl mx-auto p-6">
    {categories.map(category => (
        <CategoryCard
            key={category.id}
            category={category}
        />
    ))}
</div>
  )
}

