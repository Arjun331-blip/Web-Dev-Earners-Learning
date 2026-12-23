import React from "react";

export function Product({ title, price, i}) {
  return (
    <article key={i}>
      <p>{title}</p>
      <p>Rs. {price}</p>
    </article>
  );
}