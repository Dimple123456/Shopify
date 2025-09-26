
import { useParams } from 'react-router-dom';
import Beautycategory from '../component/Beautycategory'
import React, { useEffect, useState } from "react";
export default function Beauty() {

const [products, setProducts] = useState([]);
const {categoryName} = useParams();
  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch( `https://dummyjson.com/products/category/${categoryName}`);
      const json = await res.json();
      setProducts(json.products);
    };

    fetchProducts();
  }, []);

  return (
    <div className="container">
      <div className="row">
        {products.map((item) => (
          <Beautycategory value={item} />
        ))}
      </div>
    </div>
  );
}
