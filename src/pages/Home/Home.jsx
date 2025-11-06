import React from "react";
import { useLoaderData } from "react-router";
import ProductCard from "../../components/ProductCard/ProductCard";

const Home = () => {
  const products = useLoaderData();
  console.log(products);

  return (
    <div className="max-w-11/12 mx-auto">
      <h1 className="text-4xl font-semibold text-center my-6 text-primary">Recent Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {" "}
        {products.map((product) => ( 
          <ProductCard key={product._id} product={product}></ProductCard>
        ))}
      </div>
    </div>
  );
};

export default Home;
