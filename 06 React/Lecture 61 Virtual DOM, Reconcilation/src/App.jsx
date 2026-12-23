import { useState } from 'react'
import './App.css'
import Key from './components/Key';

function Counter(){
  const [count, setCount] = useState(0)
  return (
      <>
        <h1>{count}</h1>
        <h3>Hii</h3>
        <button onClick={() => setCount(prev => prev+1)}>Increment</button>
      </>
  )
}

function App() {
  let [change, setChange] = useState(false);
  return (
      <>
        <div>
          <h1>Hello</h1>
          <h2>Hii</h2>
          {/* { change ? (<div><Counter /></div>) : (<section><Counter /></section>) } */}
          {/* <div className={change ? "active" : "inactive"}><Counter /></div> */}
          {/* {change ? <Counter key={1} /> : <Counter key={2} />} */}
          {/* {change ? <Counter /> : <h1>main hu DON </h1>} */}
          {/* <button onClick={() => setChange( prev => !prev)}>change Tag</button> */}
        </div>
        <Key />
      </>
  )
}

export default App
