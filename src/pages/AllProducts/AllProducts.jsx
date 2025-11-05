import React, { use } from "react";
import ProductCard from "../../components/ProductCard/ProductCard";

const productsPromise = fetch("http://localhost:3000/products").then((res) =>
  res.json()
);

const AllProducts = () => {
  const products = use(productsPromise);

  return (
    <div className="max-w-11/12 mx-auto my-20">
      <h1 className="text-3xl font-bold text-center mb-10">All Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {products.map((product) => (
          <ProductCard key={product._id} product={product}></ProductCard>
        ))}
      </div>
    </div>
  );
};

export default AllProducts;
