import React, { useMemo, useState } from 'react'

function calculateSum(){
  let sum = 0;
  for(let i=0;i<1000000000;i++) sum += i;
  return sum;
}

function App() {
  let [count, setCount] = useState(0);
  let value = useMemo(() => {
    // console.log("Hello")
    return calculateSum();
  }, [])
  return (
    <div>
      <p>Value : {count}</p>
      <button onClick={() => setCount(p => p + 1)}>Click</button>
      <p>Total Sum : {value}</p>
    </div>
  )
}

export default App
