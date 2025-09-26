import React, { useEffect, useState } from "react";
import Allproducts from "../component/Allproducts";
export default function ProductusingApi() {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    const res = await fetch("https://dummyjson.com/products?limit=500");

    const jsondata = await res.json();

    setData(jsondata.products);

    console.log(jsondata);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const [filterOption, setFilterOption] = useState("");
  let sortData = [...data];

  if (filterOption === "low") {
    sortData.sort((a, b) => a.price - b.price); // Low → High
  } else if (filterOption === "high") {
    sortData.sort((a, b) => b.price - a.price); // High → Low
  }

  return (
    <>
      <div className="container-fluid">
        <div className="row align-items-center">
          <span className="fw-bold mt-4 col-auto">Products</span>
          <div className="col text-end py-4">
            <select
              className="form-select w-auto d-inline-block "
              aria-label="Default select example"
              value={filterOption}
              onChange={(e) => setFilterOption(e.target.value)}
            >
              <option value="" >
                Filter
              </option>
              <option value="low">low to high</option>
              <option value="high">high to low</option>
            </select>
          </div>
        </div>

        <div className="row">
          {sortData.map((products) => {
            return <Allproducts product={products} />;
          })}
        </div>
      </div>
    </>
  );
}
