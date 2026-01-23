import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreateUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const navigate = useNavigate();

  const Submit = (e) => {
    e.preventDefault();
    axios
      .post("https://server-i44q.onrender.com/createUser", { name, email, age })
      .then((result) => {
        console.log(result);
        navigate("/");
      })
      .catch((err) => console.log(err));
  };

  return (
    <div 
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{
        backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSi5DeckVSrBk_PuwRbTFimk1po9t16x6DpGkI6pD8P8cHbUVpnK-mtIch1JQ8L40yhkcM&usqp=CAU')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed"
      }}
    >
      <div className="container px-3">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5">
            <div 
              className="bg-white rounded p-4 shadow-lg"
              style={{
                backdropFilter: "blur(10px)",
                backgroundColor: "rgba(255, 255, 255, 0.85)"
              }}
            >
              <form onSubmit={Submit}>
                <h2 className="text-center mb-4 text-dark">Add User</h2>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label fw-bold">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    placeholder="Enter Name"
                    className="form-control py-2"
                    onChange={(e) => setName(e.target.value)}
                    style={{ fontSize: "1rem" }}
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-bold">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    placeholder="Enter Email"
                    className="form-control py-2"
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ fontSize: "1rem" }}
                  />
                </div>
                <div className="mb-4">
                  <label htmlFor="age" className="form-label fw-bold">
                    Age
                  </label>
                  <input
                    type="number"
                    id="age"
                    placeholder="Enter Age"
                    className="form-control py-2"
                    onChange={(e) => setAge(e.target.value)}
                    style={{ fontSize: "1rem" }}
                  />
                </div>
                <button 
                  type="submit" 
                  className="btn btn-primary w-100 py-2 fw-bold"
                  style={{
                    fontSize: "1rem",
                    letterSpacing: "0.5px",
                    transition: "all 0.3s ease"
                  }}
                  onMouseOver={(e) => e.target.style.transform = "translateY(-2px)"}
                  onMouseOut={(e) => e.target.style.transform = "translateY(0)"}
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateUser;