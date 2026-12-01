import React from 'react'
import { getCategories } from '../src/utils'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'

export const Home = () => {

  const [categories, setCategories] = useState([])

  useEffect(() => {
    getCategories().then(data => setCategories(data))
  }, [])

  console.log(categories)

  return (
    <div className='grid grid-cols-3 gap-4 p-4'>
      {categories.map((category) => {
        return (
          <Link to={"/products/" + category.id} key={category.id}>
            <div key={category.id} className='card bg-base-100 shadow-md'>
              <span className='text-center'>{category.name}</span>
              <img src={category.thumbnail} className='w-full h-50 object-contain' />
            </div>
          </Link>
        )
      })}
    </div>
  )
}

