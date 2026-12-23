import React from "react";
import { useState } from "react";

function ControlComponent() {
  // let [name, setName] = useState('');
  // let [email, setEmail] = useState('');
  // let [password, setPassword] = useState('');

  let [form, setForm] = useState({ name: "arjun", email: "arjun@gmail.com", password: "" });

  function signUp(e) {
    e.preventDefault();
    console.log(form);
  }

  function handleInput(e) {
    let { value, name } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }
  return (
    <>
      <h1>Form in React (Controlled Component) : {form.name}</h1>
      <form action="" onSubmit={signUp}>
        <label htmlFor="">Name: </label>
        <input
          type="text"
          placeholder="enter your name: "
          name="name"
          value={form.name}
          onInput={handleInput}
        />{" "}
        <br />
        <label htmlFor="">Email: </label>
        <input
          type="text"
          placeholder="enter your Email: "
          name="email"
          value={form.email}
          onInput={handleInput}
        />{" "}
        <br />
        <label htmlFor="">Password: </label>
        <input
          type="text"
          placeholder="enter your password : "
          name="password"
          onInput={handleInput}
        />{" "}
        <br />
        <button type="submit">Submit</button>
      </form>
    </>
  );
}

export default ControlComponent;
