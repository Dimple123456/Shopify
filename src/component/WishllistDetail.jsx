import React from "react";
import { Rating } from "@mui/material";
import { FaCartShopping } from "react-icons/fa6";
import { useSelector, useDispatch } from "react-redux";
import { AddTocartbtn } from "../redux/slice"; // ✅ for adding to cart

export default function WishlistDetail() {
  const wishlistData = useSelector((state) => state.wishlist); // ✅ wishlist slice
  const dispatch = useDispatch();

  return (
    <div className="container my-5">
      <h3 className="mb-4">My Wishlist</h3>
      <div className="row">
        {wishlistData.length === 0 ? (
          <p>No items in wishlist</p>
        ) : (
          wishlistData.map((item) => (
            <div key={item.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
              <div className="card h-100 shadow-sm">
                <img
                  src={item.thumbnail}
                  className="card-img-top"
                  alt={item.title}
                  style={{ height: "200px", objectFit: "contain" }}
                />
                <div className="card-body">
                  <p className="text-muted small">{item.category}</p>
                  <h6 className="card-title">{item.title}</h6>

                  {/* Rating */}
                  <div className="d-flex align-items-center mb-2">
                    <Rating name="read-only" value={item.rating || 0} readOnly />
                    <small className="ms-2">{item.rating}</small>
                  </div>

                  {/* Price */}
                  <p className="fs-6 text-primary mb-1">£{item.price}</p>

                  {/* Add to cart button only */}
                  <button
                    className="btn btn-sm btn-success w-100"
                    onClick={() => dispatch(AddTocartbtn(item))}
                  >
                    <FaCartShopping /> Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
