"use client"
import React, { Suspense } from 'react'
import { ComplexProducts } from '../types'
import SkeletonLoader from '../components/SkeletonLoader'
import ProductList from '../components/ProductList'


 export const getProducts =  async() => {
        const data = await fetch ('https://dummyjson.com/products')
        const products = await data.json()

        const convProducts:ComplexProducts[] = products.products

        return convProducts

    }

const page = () => {

    const products = getProducts()

    return (
    <>
        <h1 className='text-center text-4xl text-blue-400 p-3'>PRODUCT DUPLICATE TO FETCH FROM CLIENT</h1>
        <Suspense fallback={<SkeletonLoader/>}>
            <ProductList products = {products}/>
        </Suspense>
        
    </>
  )
}

export default page