import React from "react";
import img1 from "../img/Shopify - a simple eCommerce site_files/banner.webp";

export default function Thumbnail2() {
  return (
    <div className="container-fluid my-5 p-4">
      <div
        className="row align-items-center bg-light rounded-3 shadow-sm"
        style={{ minHeight: "450px" }}
      >
        {/* Left side (Image) */}
        <div className="col-12 col-md-6 p-0">
          <img
            src={img1}
            alt="Banner"
            className="img-fluid rounded-start"
            style={{ height: "100%", objectFit: "cover" }}
          />
        </div>

        {/* Right side (Text + Button) */}
        <div className="col-12 col-md-6 text-center d-flex flex-column justify-content-center p-4">
          <h1 className="fw-bold display-5">Don't miss the offer</h1>
          <h3 className="text-muted mb-3">Grab It Now</h3>
          <button
            type="button"
            className="btn btn-dark mx-auto px-4 py-2"
          >
            <b>Shop Now</b>
          </button>
        </div>
      </div>
    </div>
  );
}
