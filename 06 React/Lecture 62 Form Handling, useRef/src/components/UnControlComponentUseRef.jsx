import React from "react";
import { useRef } from "react";

function UnControlComponentUseRef() {
  let reference = useRef("arjun");
  function signUp(e) {
    e.preventDefault();
    let tag1 = reference.current.value;
    let tag2 = document.querySelector("#name").value;
    console.log(tag1 === tag2)
  }
  return (
    <>
      <h1>Form in React (UnControlled Component : uesRef)</h1>
      <form action="" onSubmit={signUp}>
        <label htmlFor="">Name: </label>
        <input ref={reference} type="text" placeholder="enter your name: " name="name" id="name" /> <br />
        <label htmlFor="">Email: </label>
        <input type="text" placeholder="enter your Email: " name="email" />{" "}
        <br />
        <label htmlFor="">Password: </label>
        <input
          type="text"
          placeholder="enter your password : "
          name="password"
        />{" "}
        <br />
        <button type="submit">Submit</button>
      </form>
    </>
  );
}

export default UnControlComponentUseRef;
