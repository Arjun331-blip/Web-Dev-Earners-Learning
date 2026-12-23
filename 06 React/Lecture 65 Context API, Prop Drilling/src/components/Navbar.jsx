import React, { use, useContext } from 'react'
import { UserContext } from '../main'
import { ThemeContext } from '../context/ThemeContext';

function Navbar() {
    let value = useContext(UserContext);
    let {theme} = use(ThemeContext);
  return (
    <div style={{backgroundColor: "purple", color: "white", padding: "20px"}}>
      <h1>Nav bar - {value}</h1>
      <h3>Theme : {theme}</h3>
    </div>
  )
}

export default Navbar
