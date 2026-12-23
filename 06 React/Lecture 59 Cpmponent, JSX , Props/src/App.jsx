// import Footer from "./components/Footer"
import Body from "./components/Body";
import NewFooter, { Footer as Footer2 } from "./components/Footer";
import Navbar from "./components/Navbar";
import { Products } from "./components/Products";

let user = {
  name: "Arjun",
  isActive: true,
};
const products = [
  {
    title: "Nike ka Jutta",
    price: 10922,
  },
  {
    title: "Pumma ka Shoes",
    price: 4098,
  },
  {
    title: "GoldStar (Old is Gold)",
    price: 10922,
  },
  {
    title: "calix ka Jutta",
    price: 10922,
  },
];

function App() {
  return (
    <>
      <Navbar user={user} />
      <Products products={products} > {user} </Products>
      <Body />
      <Footer2 />
      <NewFooter />
    </>
  );
}

export default App;
