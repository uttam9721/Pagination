import React from 'react'

const Product = ({ title, brand }) => {
  // const pro={
  //   name:"I Phones",
  //   price: 1000,
  //   description: "This is a high-end smartphone with advanced features and a sleek design."
  // }
  return (
    <div>
      <h2>{title} : {brand}</h2>
      {/* <p>Brand: {brand}</p>
      <h2>{title}</h2>
      <h2>{title}</h2> */}
      {/* <p>Price: ${pro.price.toFixed(2)}</p>
      <p>Description: {pro.description}</p> */}
    </div>
  )
}

export default Product
