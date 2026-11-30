import {useState,useEffect} from 'react'
import axios from 'axios'
const Product = () => {
    const [product,setProduct]=useState([])
    const [search,setSearch]=useState("")
    const [category,setCategory]=useState("All")
    const [rating,setRating]=useState("All")
    // console.log(product)


    const getData= async()=>{
        const res =await axios.get("https://dummyjson.com/products")
        setProduct(res.data.products)
        console.log(res.data.products)
    }
    useEffect(()=>{
        getData()

    },[])

    if(!product){
        return <h1>Loading...</h1>
    }
  
    const filteredData=product.filter((item)=>{
        return item.title.toLowerCase().includes(search.toLowerCase())  && item.All || item.category==category
    })

      if(product.length===0){
        return <h1>No data found</h1>
    }

    // const handleCategoryChange=product.filter((item)=>{
    //     return 
    // })


  return (
   <>
   <div className='flex gap-10 items-center p-10'>
    <div>
        <input
        value={search} onChange={(e)=>setSearch(e.target.value)}  
        type="text" placeholder='search' className='border-2 border-[#ccc] p-2 pt-4 pl-4 rounded-2xl w-[300px]' />
    </div>
    <div>
        <select
        value={category} onChange={(e)=>setCategory(e.target.value)}
        name="" id="">
            <option value="All">Select</option>
            <option value="beauty">beauty</option>
            <option value="groceries">groceries</option>
            <option value="furniture">furniture</option>
        </select>
    </div>
    <div>
        <select value={rating} onChange={(e)=>setRating(e.target.value)} name="" id="">
            <option value="All">Select</option>
            <option value="">A-Z</option>
            <option value="">Z-A</option>
        </select>
    </div>
   </div>
    <div className='grid grid-cols-4 gap-4 p-10'>
      {filteredData.map((item,idx)=>{
        return(
            <div key={idx} className='border-2 border-[#ccc] p-4 rounded-2xl'>
                <div>
                    <img src={item.thumbnail} alt="" />
                    <p className='font-bold'>{item.brand}</p>
                    <p>{item.title}</p>
                    <div className='flex space-x-4'>
                        <button>{item.price}</button>
                        <button>{item.weight}</button>
                    </div>
                    <p>{item.description.slice(0,50)}</p>
                </div>

            </div>
        )
      })}
    </div>
   </>
  )
}

export default Product
