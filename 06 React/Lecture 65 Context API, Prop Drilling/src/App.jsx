import React, { use, useContext } from "react";
import { UserContext } from "./main";
import Navbar from "./components/Navbar";
import ChangeTheme from "./components/ChangeTheme";

function GrandParent() {
  // let value = useContext(UserContext);  // react 18 or older use it
  let value = use(UserContext); // react 19 new fetures
  return (
    <div style={{ backgroundColor: "teal", color: "white", padding: "20px" }}>
      <h3>GrandParent - {value}</h3>
    </div>
  );
}

function Child() {
  return (
    <div style={{ backgroundColor: "red", color: "white", padding: "20px" }}>
      <h3>Child</h3>
      <GrandParent />
    </div>
  );
}

function Parent() {
  return (
    <div style={{ backgroundColor: "brown", color: "white", padding: "20px" }}>
      <h3>Parent</h3>
      <Child />
    </div>
  );
}

function App() {
  return (
    <div>
      <Navbar />
      <ChangeTheme />
    </div>
  );
}

export default App;
