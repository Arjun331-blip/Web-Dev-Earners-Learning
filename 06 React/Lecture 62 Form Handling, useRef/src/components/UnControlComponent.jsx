import React from 'react'

function UnControlComponent() {
    function signUp(e){
        e.preventDefault();
        // console.log(e.target);
        const form = new FormData(e.target);
        console.log(Object.fromEntries(form));
    }
  return (
    <>
      <h1>Form in React (UnControlled Component)</h1>
      <form action="" onSubmit={signUp}>
        <label htmlFor="">Name: </label>
        <input
          type="text"
          placeholder="enter your name: "
          name="name"
        />{" "}
        <br />
        <label htmlFor="">Email: </label>
        <input
          type="text"
          placeholder="enter your Email: "
          name="email"
        />{" "}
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
  )
}

export default UnControlComponent
