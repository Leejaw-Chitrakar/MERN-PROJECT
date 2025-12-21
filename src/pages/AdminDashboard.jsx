import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllUsers, getProfile } from "../api/auth";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("accessToken");
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        // Check if user is admin
        const profile = await getProfile(token);
        if (profile.userType !== "admin") {
          setError("Access Denied: You requires admin privileges.");
          setLoading(false);
          return;
        }
        setIsAdmin(true);

        // Fetch all users
        const data = await getAllUsers(token);
        if (Array.isArray(data)) {
          setUsers(data);
        } else {
          console.error("Unexpected response:", data);
          setError("Failed to load users.");
        }
      } catch (err) {
        console.error(err);
        setError("An error occurred while fetching data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  if (loading)
    return (
      <div className="admin-loading">
        <h2>Loading Dashboard...</h2>
      </div>
    );

  if (error)
    return (
      <div className="admin-error">
        <h2>Error</h2>
        <p>{error}</p>
      </div>
    );

  if (!isAdmin) return null;

  // Calculate stats
  const totalUsers = users.length;
  const adminCount = users.filter((u) => u.userType === "admin").length;
  const userCount = users.filter((u) => u.userType === "user").length;

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1 className="admin-title">Admin Dashboard</h1>
        <p className="admin-subtitle">
          Manage your application users and settings
        </p>
      </div>

      <div className="stats-grid">
        <div className="stat-card total">
          <div className="stat-icon">
            <i className="fas fa-users"></i>
          </div>
          <div className="stat-info">
            <h3>Total Accounts</h3>
            <p>{totalUsers}</p>
          </div>
        </div>
        <div className="stat-card admins">
          <div className="stat-icon">
            <i className="fas fa-user-shield"></i>
          </div>
          <div className="stat-info">
            <h3>Admins</h3>
            <p>{adminCount}</p>
          </div>
        </div>
        <div className="stat-card users">
          <div className="stat-icon">
            <i className="fas fa-user"></i>
          </div>
          <div className="stat-info">
            <h3>Regular Users</h3>
            <p>{userCount}</p>
          </div>
        </div>
      </div>

      <div className="table-card">
        <div className="table-header">
          <h3>Registered Users</h3>
        </div>
        <div className="table-responsive">
          <table className="users-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                {/* <th>User ID</th> */}
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td style={{ fontWeight: "600" }}>{user.name}</td>
                  <td>{user.email}</td>
                  {/* <td style={{ color: '#888', fontFamily: 'monospace' }}>{user._id}</td> */}
                  <td>
                    <span className={`badge ${user.userType}`}>
                      {user.userType}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
