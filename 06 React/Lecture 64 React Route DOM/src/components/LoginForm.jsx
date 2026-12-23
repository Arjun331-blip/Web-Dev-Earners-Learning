import React from "react";
import { Navigate, useNavigate } from "react-router";

function LoginForm() {
  const navigate = useNavigate();
  function hadleLogin(e) {
    e.preventDefault();
    console.log("llogin");
    navigate("/dashboard")
  }
  return (
    <div>
      <h1>Login</h1>
      <form action="" onSubmit={hadleLogin}>
        <input type="text" name="username" />
        <button>Submit</button>
      </form>
    </div>
  );
}

export default LoginForm;
