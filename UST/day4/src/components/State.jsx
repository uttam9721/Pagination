import React from 'react'

const State = ({modal,ram}) => {
  return (
    <div>
      <h1>State Example</h1>
        <p>This is a simple example of using state in a React component.</p>
        <p>Modal: {modal}</p>
        <p>RAM: {ram}</p>
    </div>
  )
}

export default State
