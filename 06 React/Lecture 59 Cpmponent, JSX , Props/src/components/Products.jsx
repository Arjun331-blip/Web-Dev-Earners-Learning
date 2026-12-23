import React from "react";
import { Product } from "./Product";

export function Products({products = [], children}) {
  // console.log(children)
  return (
    <main style={{ backgroundColor: "white", color: "black" }}>
      {products.map(({ title, price }, i) => {
        return <Product key={i} title={title} price={price} />;
      })}
    </main>
  );
}
