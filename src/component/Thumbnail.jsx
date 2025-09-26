import React from "react";
import img1 from "../img/Shopify - a simple eCommerce site_files/hero.webp";

export default function Thumbnail() {
  return (
    <div className="banner" style={{ background: "rgb(227 237 246)", height: "450px" }}>
      <div className="container h-100">
        <div className="row h-100 align-items-center">
          <div className="col-sm-6 ">
            <p className="fw-bold">Starting At $999</p>
            <h1 className="fw-bold">The best notebook <br /> collection 2024</h1>
            <p className="fw-bold">
               Exclusive offer <span style={{ color:"red" }}>-10%</span> off this week
            </p>
            <button className="btn btn-light fw-bold">Shop now</button>
          </div>
          <div className="col-sm-6">
            <img src={img1} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>

        </div>
      </div>
    </div>
  );
}
