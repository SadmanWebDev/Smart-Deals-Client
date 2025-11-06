import React, { use, useEffect, useRef, useState } from "react";
import { Link, useLoaderData } from "react-router";
import { AuthContext } from "../../Authentication/AuthContext";
import Swal from "sweetalert2";

const ProductDetails = () => {
  const { _id, image, title } = useLoaderData();
  const [bids, setBids] = useState([]);
  const bidModalRef = useRef(null);
  const { user } = use(AuthContext);

  const handleBidOffer = () => {
    bidModalRef.current.showModal();
  };

  const handleBidSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const price = e.target.price.value;
    const image = e.target.photo.value;
    const newBid = {
      product: _id,
      buyer_name: name,
      buyer_email: email,
      buyer_image: image,
      bid_price: price,
      status: "pending",
    };

    fetch("http://localhost:3000/bids", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(newBid),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          bidModalRef.current.close();
          Swal.fire({
            position: "top-middle",
            icon: "success",
            title: "Your bid has been placed!",
            showConfirmButton: false,
            timer: 2000,
          });
          newBid._id = data.insertedId;
          const newBids = [...bids, newBid];
          newBids.sort((a, b) => b.bid_price - a.bid_price);
          setBids(newBids);
        }
      });
  };

  useEffect(() => {
    fetch(`http://localhost:3000/product/bids/${_id}`)
      .then((res) => res.json())
      .then((data) => setBids(data));
  }, [_id]);

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="">
        <img className="w-xs rounded-2xl mt-5" src={image} alt="" />
      </div>
      <div className="flex flex-col items-center">
        <h1 className="text-4xl font-semibold mb-5">{title}</h1>
        <button
          onClick={handleBidOffer}
          className="btn btn-outline btn-primary"
        >
          I want Buy This Product
        </button>
        <dialog
          ref={bidModalRef}
          className="modal modal-bottom sm:modal-middle"
        >
          <div className="modal-box">
            <h3 className="font-bold text-xl text-center mb-3">
              Give Seller Your Offered Price
            </h3>
            <form onSubmit={handleBidSubmit}>
              <div className="grid grid-cols-2 gap-4">
                {/* Buyer Name */}
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-600 mb-1">
                    Buyer Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    defaultValue={user?.displayName}
                    readOnly
                    className="border rounded-lg p-2 "
                  />
                </div>
                {/* Buyer Email */}
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-600 mb-1">
                    Buyer Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    defaultValue={user?.email}
                    readOnly
                    className="border rounded-lg p-2 "
                  />
                </div>
              </div>

              {/* Buyer Image URL */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-600 mb-1">
                  Buyer Image URL
                </label>
                <input
                  type="url"
                  name="photo"
                  placeholder="https://...your_img_url"
                  defaultValue={user?.photoURL}
                  readOnly
                  className="border rounded-lg p-2"
                />
              </div>

              {/* Place your Price */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-600 mb-1">
                  Place your Price
                </label>
                <input
                  type="text"
                  name="price"
                  placeholder="e.g. Artisan Roasters"
                  required
                  className="border rounded-lg p-2 "
                />
              </div>

              {/* Contact Info */}
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-600 mb-1">
                  Contact Info
                </label>
                <input
                  type="text"
                  placeholder="e.g. +1-555-1234"
                  className="border rounded-lg p-2"
                />
              </div>
              <button className="btn btn-primary w-full mt-3">
                Submit Bid
              </button>
            </form>
          </div>
        </dialog>
      </div>
      <div className="flex flex-col items-center">
        <h1 className="text-3xl font-semibold">
          {" "}
          Bids For This Products:{" "}
          <span className="text-primary">{bids.length}</span>
        </h1>
        <div className="overflow-x-auto">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>SL No</th>
                <th>Buyer</th>
                <th>Buyer Email</th>
                <th>Bid Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* row 1 */}
              {bids.map((bid, index) => (
                <tr key={bid._id}>
                  <th>{index + 1}</th>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img
                            src={bid.buyer_image}
                            alt="Avatar Tailwind CSS Component"
                          />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold">{bid.buyer_name}</div>
                      </div>
                    </div>
                  </td>
                  <td>{bid.buyer_email}</td>
                  <td>{bid.bid_price}</td>
                  <th>
                    <button className="btn btn-ghost btn-xs">details</button>
                  </th>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
