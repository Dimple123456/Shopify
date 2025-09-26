import React from 'react'
import { FaSearch } from "react-icons/fa";
import { Link } from 'react-router-dom';
import LoginModal from './LoginModal';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useSelector } from 'react-redux';

export default function Navbar() {
  const cartsData = useSelector((state) => state.cart);

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary shadow rounded sticky-top" style={{ fontFamily: "sans-serif" }}>
      <div className="container-fluid">
       
        <Link to="/" className="navbar-brand fs-2 fw-bold">Shopify</Link>

        
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

      
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <form className="d-flex mx-auto my-2 my-lg-0" role="search" style={{ maxWidth: "400px", width: "100%" }}>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search"
              aria-label="Search"
              style={{ border: "2px solid blue" }}
            />
            <button
              className="btn btn-outline-success"
              type="submit"
              style={{ border: "2px solid blue", background: "blue", color: "white" }}
            >
              <FaSearch />
            </button>
          </form>

          
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 d-flex align-items-center">
            <li className="nav-item text-center">
              <Link to="/addtowish" className="nav-link fs-5" style={{ color: "black" }}>
                Wishlist❤️
              </Link>
            </li>
            <li className="nav-item text-center">
              <Link to="/products" className="nav-link fs-5" style={{ color: "black" }}>
                Products
              </Link>
            </li>
            <li className="nav-item text-center">
              <Link to="/category" className="nav-link fs-5" style={{ color: "black" }}>
                Categories
              </Link>
            </li>
            <li className="nav-item text-center">
              <LoginModal />
            </li>
            <li className="nav-item text-center">
              <Link to="/addtocart" className="nav-link">
                <ShoppingCartIcon /> <span>{cartsData.length}</span>
              </Link>
            </li>
          </ul>

        </div>
      </div>
    </nav>
  )
}
