import { Rating } from "@mui/material";
import React, { useEffect, useState } from "react";
import { FaCartShopping } from "react-icons/fa6";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function Card({ value }) {

  //  const [data, setData] = useState({});
 
   
  // const { Id } = useParams();

  // const fetchSingleData = async () => {
  //   const res = await fetch(`https://dummyjson.com/products/${Id}`);

  //   const jsondata = await res.json();

  //   setData(jsondata);

  //   console.log(jsondata);
  // };

  // useEffect(() => {
  //   fetchSingleData();
  // }, []);

  return (
    <div className="card m-3 mx-auto" style={{ width: "22rem" }}>
      <Link to="/pd1"><img
        src={value.thumbnail}
        className="card-img-top"
        alt="..."
        style={{ height: "300px" }}
      />
      </Link>
      <div className="card-body">
        <p style={{ color: "grey" }}>{value.category}</p>
        <h5 className="card-title">{value.title}</h5>
        <div className="star d-flex" style={{ position: "relative" }}>
          <Rating name="read-only" value={value.rating} readOnly />
          <p style={{ position: "absolute", left: "125px", top: "1px" }}>
            {value.rating}
          </p>
        </div>
        <p className="card-text fs-4" style={{ color: "blue", margin: "0" }}>
          {value.price}
        </p>
        <div className="price d-flex justify-content-between">
          <p className="card-text fs-5">
            <strike>{value.price}</strike> <b>-18.19%</b>
          </p>

          <a
            href="#"
            className="btn  bg-pink-500"
            style={{ background: "pink" ,color:"white"}}
          >
            <FaCartShopping />
          </a>
        </div>
      </div>
    </div>
  );
}
