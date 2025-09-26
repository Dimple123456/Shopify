import React, { useEffect, useState } from "react";
import img1 from "../img/Shopify - a simple eCommerce site_files/thumbnail.webp";
import { FaStar } from "react-icons/fa";
import { FaRegStar } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { FaHandHoldingDollar } from "react-icons/fa6";
import { FaHeart } from "react-icons/fa";
import QuantityUseState from "../hooks/QuantityUseState";
import { useNavigate, useParams } from "react-router-dom";
import { Rating } from "@mui/material";
import { useDispatch } from "react-redux";
import { AddTocartbtn } from "../redux/slice";
import { addtowishlist } from "../redux/wishlist";

export default function Productdetail() {
  const [data, setData] = useState({});
  const { id } = useParams();

  const dispatch = useDispatch();

  const AddProduct = () => {
    dispatch(AddTocartbtn(data));
  };
  
  const Addwish = () => {
    dispatch(addtowishlist(data));
  };
  

  const fetchSingleData = async () => {
    const res = await fetch(`https://dummyjson.com/products/${id}`);

    const jsondata = await res.json();

    setData(jsondata);

    console.log(jsondata);
  };

  useEffect(() => {
    fetchSingleData();
  }, []);

  return (
    <div>
      <div className="row p-4">
        <div className="col-lg-4">
          <img src={data.thumbnail} alt="" />
        </div>
        <div className="col-lg-4">
          <span className="fs-3">{data.title}</span>
          <p>
            <Rating name="read-only" value={data.rating || 0} readOnly />
            <span style={{ position: "relative", left: "10px", top: "3px" }}>
              {data.rating}
            </span>
          </p>
          <p className="fs-4" style={{ color: "blue", margin: "0" }}>
            ${data.price}
          </p>
          <div>
            <QuantityUseState />
          </div>
          <span>
            <strike>$9.99</strike>
          </span>{" "}
          <span style={{ fontWeight: "bold" }}>-10.48%</span>
          <div>
            <table className="">
              <tbody>
                <tr>
                  <td className="py-1 fw-bold">Brand</td>
                  <td>Essence</td>
                </tr>
                <tr>
                  <td className="py-1 fw-bold">Category</td>
                  <td>Beauty</td>
                </tr>
                <tr>
                  <td className="py-1 fw-bold">Stock</td>
                  <td>99</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div>
            <p className="fw-bold">About The Product</p>
            <p>
              The Essence Mascara Lash Princess is a popular mascara known for
              its volumizing and lengthening effects. Achieve dramatic lashes
              with this long-lasting and cruelty-free formula. It is important
              to take care of the patient, to be followed by the patient, but it
              will happen at such a time that there is a lot of work and pain.
              For to come to the smallest detail, no one should practice any
              kind of work unless he derives some benefit from it. Do not be
              angry with the pain in the reprimand in the pleasure he wants to
              be a hair from the pain in the hope that there is no breeding.
              Unless they are blinded by lust, they do not come forth; they are
              in fault who abandon their duties and soften their hearts, that
              is, their labors.
            </p>
          </div>
          <div>
            <button
              className="p-1 px-3 rounded border-0"
              style={{ backgroundColor: "pink", color: "white" }}
              onClick={AddProduct}
            >
              <FaShoppingCart />
            </button>
            <button
              className="p-1 px-3 mx-2 rounded border-0"
              style={{ backgroundColor: "blue", color: "white" }}
            >
              <FaHandHoldingDollar />
            </button>
            <button
              className="p-1 px-3 rounded border-0"
              style={{ backgroundColor: "yellow", color: "white" }}
              
              onClick={Addwish}
            >
              <FaHeart />
            </button>
          </div>
        </div>
        <div className="col-lg-4">
          <h3>Reviews</h3>
          <div className="atuny">
            <span className="fw-bold">atuny0</span>
            <div>
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <span style={{ position: "relative", left: "10px", top: "3px" }}>
                5
              </span>
              <p>
                The product is nice. I got the delivery on time. I am using it
                for the last four months. My exprience with this product is very
                good.
              </p>
            </div>
          </div>
          <div className="hbingley">
            <div>
              <span className="fw-bold">hbingley1</span>
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaRegStar />
              <span style={{ position: "relative", left: "10px", top: "3px" }}>
                4
              </span>
              <p>
                I am satisfied with the value for money of the product.
                Everything seems nice but the delivery time seems a bit delayed
              </p>
            </div>
          </div>
          <div className="rshawe2">
            <span className="fw-bold">reshawe2</span>
            <div>
              <FaStar />
              <FaStar />
              <FaStar />
              <FaRegStar />
              <FaRegStar />
              <span style={{ position: "relative", left: "10px", top: "3px" }}>
                3
              </span>
              <p>
                I found the product not long lasting. The quality also seemed a
                bit downgraded. I don't think its value for money.
              </p>
            </div>
          </div>
          <div className="yraigatt3">
            <span className="fw-bold">yraigatt3</span>
            <div>
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaRegStar />
              <span style={{ position: "relative", left: "10px", top: "3px" }}>
                4
              </span>
              <p>
                The product is nice. I got the delivery on time. I am using it
                for the last four months. My exprience with this product is very
                good.
              </p>
            </div>
          </div>
          <div className="kmeus4">
            <span className="fw-bold">kmeus4</span>
            <div>
              <FaStar />
              <FaStar />
              <FaStar />
              <FaRegStar />
              <FaRegStar />
              <span style={{ position: "relative", left: "10px", top: "3px" }}>
                3
              </span>
              <p>
                The quality could have been better. I feel like wasting my
                money. I should have been more careful while buying it..
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
