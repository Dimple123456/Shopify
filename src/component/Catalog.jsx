import React from "react";
import { Link } from "react-router-dom";

export default function Catalog({ value }) {
  return (
    <div className="col-xs-12 col-sm-6 col-md-6 col-lg-2 m-4 mx-auto " >
      <div className=" cdiv p-3">
        <p>{value.name}</p>
        <Link to={`/categories/${value.slug}`}>
          view products
        </Link>
      </div>
    </div>
  );
}
