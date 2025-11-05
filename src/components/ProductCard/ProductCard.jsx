import React from "react";
import { Link } from "react-router";

const ProductCard = ({ product }) => {
  const { _id, title, image, price_max, price_min } = product;
  return (
    <div>
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure>
          <img className=" object-cover" src={image} alt="Shoes" />
        </figure>
        <div className="card-body">
          <div className="badge badge-primary badge-outline">On Sale</div>
          <h2 className="card-title">{title}</h2>
          <p className="text-primary">
            ${price_min} - ${price_max}
          </p>
          <Link
            to={`/product/${_id}`}
            className="btn btn-primary btn-outline"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
