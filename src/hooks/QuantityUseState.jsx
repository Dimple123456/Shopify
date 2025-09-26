import React, { useState } from "react";

export default function QuantityUseState() {
  const [quantity, setquantity] = useState(0);
  const lessQuantity = () => {
    if (quantity > 0) {
      setquantity(quantity - 1);
    }
  };
  return (
    <div className="d-flex align-items-center">
      <button style={{border:"none",width:"40px",borderRadius:"5px"}} onClick={lessQuantity}>-</button>
      <p className="p-2 text-center" style={{width:"40px",marginTop:"15px"}}> {quantity}</p>
      <button style={{border:"none",borderRadius:"5px",width:"40px"}}
        onClick={() => {
          setquantity(quantity + 1);
        }}
      >
        +
      </button>
    </div>
  );
}
