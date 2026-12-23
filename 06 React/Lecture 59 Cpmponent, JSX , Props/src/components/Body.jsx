import React from "react";
import { Product } from "./Product";

let books = [
    { 
        title: "Mathematics", 
        price: 500 
    }, {
        title: "Software",
        price: 1000
    }
];
export default function Body({ name, isLoggedIn }) {
  return (
    <>
      {books.map(({ title, price }, i) => {
        return <Product key={i} title={title} price={price} />;
      })}
    </>
  );
}
