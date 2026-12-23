import React, { useState } from 'react'

function Counter({printValue}) {
  let [value, setValue] = useState(0);
  let count = 0;
  function increment(){
    count++;
    // setValue(value+1)
    // setValue(value+1)
    // setValue(value+1)
    // setValue(value+1)
    setValue((prev) => prev+1)
    printValue(value);
    // setValue((prev) => prev+1)
    // setValue((prev) => prev+1)
    // setValue((prev) => prev+1)
    // setValue(value++)
    // setValue(value++)
    // setValue(value++)
    // setValue(value++)
  }
  // console.log({count, value})
  // console.log("re - render")
  function decrement(){
    count--;
    setValue(prev => prev - 1);
    printValue(value);
    // setValue(value-1)
    // setValue(value-1)
    // setValue(value-1)
    // setValue(value-1)
    // setValue(value--)
    // setValue(value--)
    // setValue(value--)
    // setValue(value--)
  }
  return (
    <div style={{display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", margin: "50px"}}>
      <h1>Counter</h1>
      <button onClick={increment} type='button'>Increment +</button>
      <span>Count: {value}</span>
      <button onClick={decrement} type='button'>Decrement -</button>
    </div>
  )
}

export default Counter
