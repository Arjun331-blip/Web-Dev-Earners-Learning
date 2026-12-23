import React, { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

function Timer(){
  useEffect(() => {
    let interval = setInterval(() => {
      console.log("Timer Interval");
    }, 1000);
    return () => {
      console.log("clean up function")
      clearInterval(interval);
    }
  },[])
  return (
    <div>
      <h1>Timer Component</h1>
    </div>
  )
}

function App({ title = "App Component" }) {
  let [products, setProducts] = useState([]);
  let [name, setName] = useState("");
  let [showTimer, setShowTimer] = useState(true);
  let [isLoading, setIsLoading] = useState(true)
  useEffect(() => {
    async function fetchData() {
      // let res = await fetch("https://dummyjson.com/products?limit=0");
      // let data = await res.json();
      let {data} = await axios.get("https://dummyjson.com/products?limit=0");
      console.log(data);
      setProducts(data.products);
      setIsLoading(false);
    }
    fetchData();
    console.log("Hii")
    return function (){
      console.log("clean - up function")
    };
  },[name]);

  // if(isLoading){
  //   return <div style={{height: "100vh", display: "flex", justifyContent: "center", alignItems: "center"}}>
  //     <span className="loader"></span> </div>
  // }

  return (
<div>
      {showTimer && <Timer/>}
      <br />
      <button onClick={() => setShowTimer(prev => !prev)}>Toggle Timer Component</button>
      <br />
      <h1>App - {products.length} , {title} </h1>
      <input type="text" onInput={(e) => setName(e.target.value)} />
      <p>{name}</p>
      {isLoading && <span className="loader"></span>}
      {products.map(({ thumbnail, id }) => (
        <img
          src={thumbnail}
          key={id}
          className="img-fluid rounded-top"
          alt=""
        />
      ))}
    </div>
  );
}

export default App;
