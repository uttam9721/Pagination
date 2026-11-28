// import { useState } from "react"
// // import React,useState from 'react'

// const App = () => {


//     const [search,setSearch]=useState('')
//     const [category,setCategory]=useState('All')
//     const products = [
//   { name: "iPhone 16 Pro", category: "Electronics", price: 119900 },
//   { name: "Samsung Galaxy S25 Ultra", category: "Electronics", price: 129999 },
//   { name: "HP Pavilion Laptop", category: "Computers", price: 65000 },
//   { name: "Nike Air Max Shoes", category: "Footwear", price: 8500 },
//   { name: "Adidas Running Shoes", category: "Footwear", price: 5500 },
//   { name: "boAt Rockerz 450", category: "Accessories", price: 1499 },
//   { name: "Sony Wireless Headphones", category: "Electronics", price: 4999 },
//   { name: "Men's Casual T-Shirt", category: "Clothing", price: 799 },
//   { name: "Premium Leather Backpack", category: "Bags", price: 2499 },
//   { name: "Apple Watch Series 10", category: "Smartwatches", price: 46900 }
// ];

// const searchProducts=products.filter((e)=>{
//     return(
//         e.name.toLowerCase().includes(search.toLowerCase()) && category==="All" || e.category==category
//     )
// })


// const filteredProducts=products.filter((item)=>{
//     return category==="All" || item.category===category
// })


// if(searchProducts.length===0){
//     return(
//         <div className="flex justify-center items-center h-screen">
//             <p>Product not found</p>
            
//         </div>
//     )
// }



//   return (
//   <>
//    <div className="flex gap-6">
//             <div>
//                 <input 
//             value={search}
//             onChange={(e)=>setSearch(e.target.value)}
//             type="text" placeholder='Search Product' className='border-2 p-2 rounded-md text-white' />
            
//             </div>
//             <div>
//                 <select value={category} onChange={(e)=>setCategory(e.target.value)} name="" id="">
//                     <option value="All">All</option>
//                     <option value="Electronics">Electronics</option>
//                     <option value="Computers">Computers</option>
//                     <option value="Footwear">Footwear</option>
//                     <option value="Clothing">Clothing</option>
//                     <option value="Bags">Bags</option>
//                 </select>
//             </div>
//         </div>
  

//     <div className='grid grid-cols-3 gap-4 p-4 justify-center text-center pt-4'>
       
//         {filteredProducts.map((item,idx)=>{
//             return(
//                 <div key={idx} className='border-2 p-2'>
//                     <h2>{item.name}</h2>
//                     <p>Category: {item.category}</p>
//                     <p>Price: ${item.price.toLocaleString()}</p>
//                 </div>
//             )
//         })}
      
//     </div>
//     </>
//   )
// }

// export default App





import { useState } from "react"

const App = () => {

    const [search,setSearch]=useState('')
    const [category,setCategory]=useState('All')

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
            e.name.toLowerCase().includes(search.toLowerCase()) && category==="All" || e.category==category
        )
    })

    // const filteredProducts=products.filter((item)=>{
    //     return category==="All" || item.category===category
    // })

    if(searchProducts.length===0){
        return(
            <div className="flex justify-center items-center h-screen bg-slate-950 text-white">
                <p className="text-2xl font-bold">Product not found</p>
            </div>
        )
    }

    return (
        <>
            <div className="min-h-screen bg-slate-950 text-white p-6 md:p-10">

                <div className="max-w-7xl mx-auto">

                    {/* Heading */}
                    <div className="text-center mb-10">
                        <h1 className="text-4xl font-bold mb-3">
                            Product Store
                        </h1>
                        <p className="text-gray-400">
                            Explore our latest products
                        </p>
                    </div>

                    {/* Search and Dropdown */}
                    <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 mb-8 flex flex-col md:flex-row gap-4">

                        <input
                            value={search}
                            onChange={(e)=>setSearch(e.target.value)}
                            type="text"
                            placeholder="Search Product..."
                            className="w-full md:flex-1 bg-slate-800 border border-slate-700 p-3 rounded-xl outline-none focus:border-blue-500 transition"
                        />

                        <select
                            value={category}
                            onChange={(e)=>setCategory(e.target.value)}
                            className="bg-slate-800 border border-slate-700 p-3 rounded-xl outline-none focus:border-blue-500 cursor-pointer"
                        >
                            <option value="All">All Categories</option>
                            <option value="Electronics">Electronics</option>
                            <option value="Computers">Computers</option>
                            <option value="Footwear">Footwear</option>
                            <option value="Clothing">Clothing</option>
                            <option value="Bags">Bags</option>
                        </select>

                    </div>

                    {/* Product Count */}
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-semibold">
                            All Products
                        </h2>
                        <span className="text-sm text-gray-400">
                            {searchProducts.length} Products
                        </span>
                    </div>

                    {/* Product Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                        {searchProducts.map((item,idx)=>{
                            return(
                                <div
                                    key={idx}
                                    className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300 shadow-lg"
                                >

                                    <div className="h-36 bg-slate-800 rounded-xl flex items-center justify-center mb-5">
                                        <span className="text-5xl">🛍️</span>
                                    </div>

                                    <span className="text-xs bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full">
                                        {item.category}
                                    </span>

                                    <h2 className="text-lg font-semibold mt-4 mb-3">
                                        {item.name}
                                    </h2>

                                    <div className="flex justify-between items-center">
                                        <p className="text-xl font-bold text-blue-400">
                                            ₹{item.price.toLocaleString('en-IN')}
                                        </p>

                                        <span className="text-green-400 text-sm">
                                            In Stock
                                        </span>
                                    </div>

                                    <button className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-xl mt-5 font-semibold transition">
                                        View Product
                                    </button>

                                </div>
                            )
                        })}

                    </div>

                </div>
            </div>
        </>
    )
}

export default App

