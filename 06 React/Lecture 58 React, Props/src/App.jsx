import {Fragment} from "react";

let colors = ["red", "green", "blue", "pink", "yellow"];
let user = {
  name: "arjun", 
  isOnline: true,
}

function printName(){
  console.log(user.name)
}
function App() {
  return (
    <Fragment>
      <h1>Hello</h1>
      <div>Hii</div>
      <p>{5+6}</p>
      {/* <ul>
        {
          colors.map((c) => {
            return <li>{c}</li>
          })
        }
      </ul> */}
        <p>{user.isOnline ? `${user.name} is online` : `${user.name} is Offline`}</p>
        <button onClick={printName}>click on</button>
    </Fragment>
  );
}

export default App;
