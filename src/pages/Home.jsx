import React, { useEffect, useState } from "react";
import Thumbnail from "../component/Thumbnail";
import Quality from "../component/Quality";
import Card from "../component/Card";
import { FaShoppingCart } from "react-icons/fa";
import Thumbnail2 from "../component/Thumbnail2";
import Card1 from "../component/Card1";
import Allproducts from "../component/Allproducts";
import Productdetail from "../component/Productdetail";

// import { CiDeliveryTruck } from "react-icons/ci";

export default function Home() {
  const [data1, setData1] = useState([]);
  const [data2, setData2] = useState([]);


  const fetchData = async () => {
    const res = await fetch("https://dummyjson.com/products?limit=12");

    const jsondata = await res.json();

    setData1(jsondata.products);

    console.log(jsondata);
  };

  useEffect(() => {
    fetchData();
    fetchData1();
  }, []);

  const fetchData1 = async () => {
    const res = await fetch("https://dummyjson.com/products?limit=12&skip=12");

    const jsondata = await res.json();

    setData2(jsondata.products);

    console.log(jsondata);
  };

  
  return (
    <>
      <Thumbnail />
      <Quality />

      <div className="container-fluid">
        <div className="row">
          {data1.map((props) => {
            return (
              <div className="col-md-6 col-lg-3">
                <Allproducts product={props} />
              </div>
            );
          })}
        </div>
      </div>
      <Thumbnail2 />
      <div className='container-fluid'>
          <div className="row">
            {
              data2.map((props)=>{
                   return <div  className="col-md-6 col-lg-3">
               <Allproducts  product={props}  />
                </div>
              })
            }
          </div>
         </div>
      {/* <Productdetail/> */}
            
      {/* <Card1 title="Eyeshadow Palette with Mirror" price="$16.35" atc={<FaShoppingCart />} img={img1}/> */}
      {/* <Allproducts title="Eyeshadow Palette with Mirror" price="$16.35" atc={<FaShoppingCart />} img={img2}/> */}
      {/* <Catalog/> */}
    </>
  );
}
