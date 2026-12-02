import React,{useState} from 'react'

const App = () => {
  const [val, setVal]=useState(0)
  console.log(val)

  return (
    <div>
      <h1>{val}</h1>
      <button onClick={()=>setVal(val+1)}>Increment</button>
      <button onClick={()=>setVal(val+1)}>Increment</button>
    </div>
  )
}

export default App
