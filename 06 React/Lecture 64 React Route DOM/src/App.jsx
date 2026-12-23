import React, { useState } from "react";
import { Routes, Route, Outlet, Link, useParams } from "react-router";
import LoginForm from "./components/LoginForm";
import Dashboard from "./components/Dashboard";

const products = [
  {id: 1, title: "Laptop"},
  {id: 2, title: "Mobile"},
];

function Home() {
  return (
      <>
         <h1>Home</h1>
         {products.map(p => <section key={p.id}><Link to={`/product-page/${p.id}`}>{p.title}</Link></section>)}
      </>
  );
}
function ProductPage() {
  const params = useParams();
  let data =  products.find(p => p.id === Number(params.id));
  return (
    <>
        <h1>Product Page</h1>
        {
            data ? <div>{data.title}</div> : "No Products Found"
        }
    </>
  );
}
function AboutUs() {
  return <h1>AboutUs</h1>;
}
function Navbar() {
  return (
    <>
      <ul>
        <Link to={"/"}>Home</Link> <br />
        <Link to={"/product-page"}>Product Page</Link> <br />
        <Link to={"/login"}>Login</Link> <br />
        <Link to={"about-us"}>About Us</Link> <br />
      </ul>
      {/* <ul>
        <a href={"/"}>Home</a> <br />
        <a href={"/product-page"}>Product Page</a> <br />

        <a href={"about-us"}>About Us</a> <br />
      </ul> */}
      <Outlet />
    </>
  );
}
{
  /* 
      {page == "home" && <Home/>}
      {page == "productPage" && <ProductPage/>}
      {page == "aboutUs" && <AboutUs/>} */
}

function App() {
  let [page, setPage] = useState("productPage");
  return (
    <Routes>
      <Route path="/" element={<Navbar />}>
        <Route path="/" element={<Home />} />
        <Route path="/product-page/:id" element={<ProductPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/about-us" element={<AboutUs />} />
      </Route>
      <Route path="*" element={<h1>Page Not Found</h1>} />
      <Route path="/login" element={<LoginForm />} />
    </Routes>
  );
}

export default App;
