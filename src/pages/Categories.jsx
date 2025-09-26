import React, { useEffect, useState } from "react";
import Catalog from "../component/Catalog";
import { useParams } from "react-router-dom";


export default function Categories() {
  const [cdata , setCData] = useState([]);
  const { categoryName } = useParams();

    const fetchData = async () => {
      const name = await fetch ('https://dummyjson.com/products/categories');
       const jdata = await name.json();

       setCData (jdata);
       console.log(jdata);
    };
    useEffect(() => {
      fetchData();
    },[categoryName]);
  
  return (
    <div className = "container"> 
    <div className="row">
      {
        cdata.map((props) =>{

          return<Catalog value = {props}  />
        } )
      }
    </div>
    </div>
  );
}
