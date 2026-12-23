import { useState } from "react"
import Counter from "./components/Counter"
import Navbar from "./components/Navbar";
import Todo from "./components/Todo";

function App() {
  let [value, setValue] = useState(0);
  function printValue(value){
    // console.log(value)
    setValue(value);
  }
  return (
    <>
      <Todo />
      {/* <Navbar count={value} />
      <Counter printValue={printValue} />  */}
      {/* <Counter />  */}
    </>
  )
  
}

export default App
