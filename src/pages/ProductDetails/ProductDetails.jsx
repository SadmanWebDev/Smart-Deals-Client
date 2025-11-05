import React from "react";
import { Link, useLoaderData } from "react-router";

const ProductDetails = () => {
  const product = useLoaderData();

  return (
    <div className="flex flex-col items-center">
      <div className="">
        <img className="w-xs" src={product.image} alt="" />
      </div>
      <div className="">
        <h1 className="text-4xl font-semibold mb-5">{product.title}</h1>
        <button className="btn btn-outline btn-primary">
          I want Buy This Product
        </button>
        <Link className="btn btn-outline btn-primary" to={"/all-products"}>Go To All Products</Link>
      </div>
    </div>
  );
};

export default ProductDetails;
