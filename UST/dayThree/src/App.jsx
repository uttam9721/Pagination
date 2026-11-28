import { useState } from "react"
// import React,useState from 'react'

const App = () => {

    const [search,setSearch]=useState('')

    const products = [
  { name: "iPhone 16 Pro", category: "Electronics", price: 119900 },
  { name: "Samsung Galaxy S25 Ultra", category: "Electronics", price: 129999 },
  { name: "HP Pavilion Laptop", category: "Computers", price: 65000 },
  { name: "Nike Air Max Shoes", category: "Footwear", price: 8500 },
  { name: "Adidas Running Shoes", category: "Footwear", price: 5500 },
  { name: "boAt Rockerz 450", category: "Accessories", price: 1499 },
  { name: "Sony Wireless Headphones", category: "Electronics", price: 4999 },
  { name: "Men's Casual T-Shirt", category: "Clothing", price: 799 },
  { name: "Premium Leather Backpack", category: "Bags", price: 2499 },
  { name: "Apple Watch Series 10", category: "Smartwatches", price: 46900 }
];

const searchProducts=products.filter((e)=>{
    return(
        e.name.toLowerCase().includes(search.toLowerCase())
    )
})


  return (

    <div className='grid grid-cols-3 gap-4 p-4 justify-center text-center pt-4'>
        <div>
            <input 
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
            type="text" placeholder='Search Product' className='border-2 p-2 rounded-md text-white' />
        </div>
        {searchProducts.map((item,idx)=>{
            return(
                <div key={idx} className='border-2 p-2'>
                    <h2>{item.name}</h2>
                    <p>Category: {item.category}</p>
                    <p>Price: ${item.price.toLocaleString()}</p>
                </div>
            )
        })}
      
    </div>
  )
}

export default App
