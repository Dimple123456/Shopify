import React from "react";
import { CiDeliveryTruck } from "react-icons/ci";
import { RiRefund2Fill } from "react-icons/ri";
import { CiDiscount1 } from "react-icons/ci";
import { MdOutlineSupportAgent } from "react-icons/md";

export default function Quality() {
  return (
    <div className="container-fluid">
      <div className="row gx-3 gy-3">

        {/* Box 1 */}
        <div className="col-12 col-md-6 col-lg-3 p-3">
          <div className="d-flex align-items-center p-3" style={{background:"rgb(243 244 246)"}}>
            <CiDeliveryTruck style={{ fontSize: "60px" }} />
            <div className="ms-3">
              <p className="fw-bold mb-0">Free Delivery</p>
              <span className="text-muted">Order from all items</span>
            </div>
          </div>
        </div>

        {/* Box 2 */}
        <div className="col-12 col-md-6 col-lg-3 p-3">
          <div className="d-flex align-items-center p-3" style={{background:"rgb(243 244 246)"}}>
            <RiRefund2Fill style={{ fontSize: "60px" }} />
            <div className="ms-3">
              <p className="fw-bold mb-0">Return & Refund</p>
              <span className="text-muted">Money back guarantee</span>
            </div>
          </div>
        </div>

        {/* Box 3 */}
        <div className="col-12 col-md-6 col-lg-3 p-3">
          <div className="d-flex align-items-center p-3" style={{background:"rgb(243 244 246)"}}>
            <CiDiscount1 style={{ fontSize: "60px" }} />
            <div className="ms-3">
              <p className="fw-bold mb-0">Member Discount</p>
              <span className="text-muted">On order over $99</span>
            </div>
          </div>
        </div>

        {/* Box 4 */}
        <div className="col-12 col-md-6 col-lg-3 p-3">
          <div className="d-flex align-items-center p-3" style={{background:"rgb(243 244 246)"}}>
            <MdOutlineSupportAgent style={{ fontSize: "60px" }} />
            <div className="ms-3">
              <p className="fw-bold mb-0">Support 24/7</p>
              <span className="text-muted">Contact us 24 hours a day</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
