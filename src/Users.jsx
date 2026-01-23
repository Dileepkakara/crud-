import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get(`https://server-i44q.onrender.com/`)
      .then((res) => setUsers(res.data))
      .catch((err) => console.log(err));
  }, []);

  const deleteUser = (id) => {
    axios
      .delete(`https://server-i44q.onrender.com/delete/${id}`)
      .then((res) => {
        console.log(res);
        setUsers(users.filter((user) => user._id !== id));
      })
      .catch((err) => console.log(err));
  };

  return (
    <div
      className="min-vh-100 py-4 d-flex align-items-center"
      style={{
        backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSi5DeckVSrBk_PuwRbTFimk1po9t16x6DpGkI6pD8P8cHbUVpnK-mtIch1JQ8L40yhkcM&usqp=CAU')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed"
      }}
    >
      <div className="container px-3">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10 col-xl-8">
            <div 
              className="bg-white rounded-3 p-4 shadow-lg"
              style={{
                backdropFilter: "blur(5px)",
                backgroundColor: "rgba(255, 255, 255, 0.9)"
              }}
            >
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4">
                <h2 className="text-dark mb-3 mb-md-0">User List</h2>
                <Link 
                  to="/create" 
                  className="btn btn-success px-4 py-2 fw-bold"
                  style={{
                    fontSize: "1rem",
                    letterSpacing: "0.5px",
                    transition: "all 0.3s ease"
                  }}
                  onMouseOver={(e) => e.target.style.transform = "translateY(-2px)"}
                  onMouseOut={(e) => e.target.style.transform = "translateY(0)"}
                >
                  <i className="fas fa-plus me-2"></i>Add User
                </Link>
              </div>

              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th scope="col" className="py-3">Name</th>
                      <th scope="col" className="py-3">Email</th>
                      <th scope="col" className="py-3">Age</th>
                      <th scope="col" className="py-3 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user._id}>
                        <td className="py-3">{user.name}</td>
                        <td className="py-3">{user.email}</td>
                        <td className="py-3">{user.age}</td>
                        <td className="py-3">
                          <div className="d-flex justify-content-center gap-2 flex-wrap">
                            <Link
                              to={`/update/${user._id}`}
                              className="btn btn-sm btn-primary px-3 py-2"
                              style={{
                                minWidth: "80px",
                                transition: "all 0.3s ease"
                              }}
                              onMouseOver={(e) => e.target.style.transform = "translateY(-2px)"}
                              onMouseOut={(e) => e.target.style.transform = "translateY(0)"}
                            >
                              <i className="fas fa-edit me-1"></i>Edit
                            </Link>
                            <button
                              className="btn btn-sm btn-danger px-3 py-2"
                              style={{
                                minWidth: "80px",
                                transition: "all 0.3s ease"
                              }}
                              onMouseOver={(e) => e.target.style.transform = "translateY(-2px)"}
                              onMouseOut={(e) => e.target.style.transform = "translateY(0)"}
                              onClick={() => {
                                if (window.confirm("Are you sure you want to delete this user?")) {
                                  deleteUser(user._id);
                                }
                              }}
                            >
                              <i className="fas fa-trash me-1"></i>Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {users.length === 0 && (
                <div className="text-center py-5">
                  <i className="fas fa-users fa-3x text-muted mb-3"></i>
                  <h4 className="text-muted">No users found</h4>
                  <p className="text-muted">Add a new user to get started</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Users;