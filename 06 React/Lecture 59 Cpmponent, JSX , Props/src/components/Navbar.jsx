function Navbar({user}){
  // console.log(user)
  let {name, isActive} = user
  return(
    <ul>
      <li>Home</li>
      <li>Shop</li>
      <li>About us</li>
      <li>{isActive ? name: "Login"}</li>
    </ul>
  )
};

export default Navbar;