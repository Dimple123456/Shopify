import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useSelector, useDispatch } from "react-redux";
import { IncrementQty, DecrementQty, removeFromCart} from "../redux/slice"; // adjust path

const Addtocart = () => {
  const cartsData = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  
  return (
    <div className="container my-5">
      <div className="row">
        
        <div className="col-lg-8 col-md-12 mb-4">
          <div className="card shadow p-3">
            <h4 className="mb-3">Shopping Cart</h4>

            <div className="cart-items" style={{ maxHeight: "400px", overflowY: "auto" }}>
              {cartsData.map((item) => (
                <div key={item.id} className="d-flex align-items-center border-bottom py-3">
                  {/* Image */}
                  <div className="me-3" style={{ width: "100px", height: "100px" }}>
                    <img
                      src={item.thumbnail}
                      alt="Product"
                      style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-grow-1">
                    <h6>{item.title}</h6>
                    <p className="text-muted small mb-1">{item.category}</p>
                    <button
                      className="btn btn-link text-danger p-0 small"
                      onClick={() => dispatch(removeFromCart(item.id))}
                    >
                      Remove
                    </button>
                  </div>

                  {/* Quantity */}
                  <div className="d-flex align-items-center">
                    <button
                      className="btn btn-outline-dark btn-sm"
                      onClick={() => dispatch(DecrementQty(item.id))}
                    >
                      -
                    </button>
                    <input
                      type="text"
                      value={item.quantity}
                      readOnly
                      className="form-control mx-2 text-center"
                      style={{ width: "50px" }}
                    />
                    <button
                      className="btn btn-outline-dark btn-sm"
                      onClick={() => dispatch(IncrementQty(item.id))}
                    >
                      +
                    </button>
                  </div>

                  {/* Price */}
                  <div className="text-end" style={{ width: "120px" }}>
                    <p className="mb-0">£{item.price.toFixed(2)}</p>
                    <strong>£{(item.price * item.quantity).toFixed(2)}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="col-lg-4 col-md-12">
          <div className="card shadow p-3">
            <h5>Order Summary</h5>
            <hr />
            <div className="d-flex justify-content-between">
              <span>Items ({cartsData.length})</span>
              <span>
                £
                {cartsData
                  .reduce((total, item) => total + item.price * item.quantity, 0)
                  .toFixed(2)}
              </span>
            </div>

            <hr />
            <div className="d-flex justify-content-between">
              <strong>Total Cost</strong>
              <strong>
                £
                {(
                  cartsData.reduce((total, item) => total + item.price * item.quantity, 0) + 5
                ).toFixed(2)}
              </strong>
            </div>
            <button className="btn btn-primary w-100 mt-3">Checkout</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Addtocart;
