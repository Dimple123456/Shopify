import React from "react";
import { Rating } from "@mui/material";
import { FaCartShopping } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { AddTocartbtn } from "../redux/slice";

export default function Allproducts({ product }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // navigate to product details page
  const sendData = () => {
    navigate(`/product/${product.id}`);
  };

  // redux: add to cart
  const AddProduct = () => {
    dispatch(AddTocartbtn(product));
  };

  return (
    <div className="card m-3 mx-auto" style={{ width: "22rem" }}>
      <img
        src={product.thumbnail}
        onClick={sendData}
        className="card-img-top"
        alt={product.title}
        style={{ height: "300px", cursor: "pointer" }}
      />
      <div className="card-body">
        <p style={{ color: "grey" }}>{product.category}</p>
        <h5 className="card-title">{product.title}</h5>

        <div className="star d-flex" style={{ position: "relative" }}>
          <Rating name="read-only" value={product.rating} readOnly />
          <p style={{ position: "absolute", left: "125px", top: "1px" }}>
            {product.rating}
          </p>
        </div>

        <p className="card-text fs-4" style={{ color: "blue", margin: "0" }}>
          ${product.price}
        </p>

        <div className="price d-flex justify-content-between">
          <p className="card-text fs-5">
            <strike>${product.price}</strike> <b>-18.19%</b>
          </p>

          <div
            className="btn"
            onClick={AddProduct}
            style={{ background: "pink", color: "white" }}
          >
            <FaCartShopping />
          </div>
        </div>
      </div>
    </div>
  );
}
