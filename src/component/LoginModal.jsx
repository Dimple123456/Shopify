import React from "react";
import { GrUserManager } from "react-icons/gr";
import { FaUnlock } from "react-icons/fa";
export default function LoginModal() {
  return (
    <div>
      <div>
        <button
          type="button"
          className="btn fs-5"
          data-bs-toggle="modal"
          data-bs-target="#exampleModal"
          style={{ color: "grey" }}
        >
          <GrUserManager style={{ marginBottom: "5px" }} />
          Login
        </button>
        <div
          className="modal fade"
          id="exampleModal"
          tabIndex={-1}
          aria-labelledby="exampleModalLabel"
          aria-hidden="true"
          data-bs-backdrop="false"

        >
          <div className="modal-dialog ">
            <div className="modal-content " style={{ width: "450px" }}>
              <div className="modal-body">
                
               <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" style={{marginLeft:"380px",fontSize:"15px"}}/>
                <div className=" my-2 d-flex align-items-center justify-content-center">
                  <FaUnlock /> <b>Login</b> <FaUnlock />
                </div>
                <div className="input-group ">
                  <input
                    type="text"
                    className="form-control border border-black mb-3"
                    placeholder="Your Username here"
                    aria-label="Username"
                    aria-describedby="visible-addon"
                  />
                </div>
                <div className="input-group">
                  <input
                    type="password"
                    className="form-control border border-black"
                    placeholder= "Your Password here"
                    aria-label="Username"
                    aria-describedby="visible-addon"
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary mt-3"
                  style={{ width: "100%" }}
                >
                  {" "}
                  Submit
                </button>
                <p className="fw-bold mt-3" style={{fontSize:"15px",color:"blue"}}> <span style={{color:"black",marginRight:"5px"}}>No Account?</span>Register</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
