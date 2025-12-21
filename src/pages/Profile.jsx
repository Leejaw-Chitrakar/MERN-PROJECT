import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Profile.css";

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("accessToken");
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const res = await axios.get("http://localhost:5000/api/auth/getuser", {
          headers: {
            "auth-token": token,
          },
        });
        setUser(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) return <div className="loading-spinner">Loading...</div>;
  if (!user)
    return (
      <div className="error-message">Please log in to view your profile.</div>
    );

  // Placeholder avatar if none exists (using initials or default image)
  const getInitials = (name) => {
    return name ? name.charAt(0).toUpperCase() : "U";
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="cover-photo"></div>
        <div className="profile-nav-container">
          <div className="user-info-overlay">
            <div className="profile-avatar-container">
              {/* Use a placeholder image or initials style */}
              <div
                className="profile-avatar"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "3rem",
                  color: "#888",
                }}
              >
                {getInitials(user.name)}
              </div>
            </div>
            <div className="profile-basic-info">
              <h1>{user.name}</h1>
              <p>{user.email}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="profile-container">
        {/* Left Sidebar */}
        <div className="profile-sidebar">
          <div className="info-card">
            <h3>About</h3>
            <div className="info-item">
              <strong>Joined:</strong>
              <span>
                {new Date(user.date || Date.now()).toLocaleDateString()}
              </span>
            </div>
            <div className="info-item">
              <strong>Email:</strong>
              <span>{user.email}</span>
            </div>
            <div className="info-item">
              <strong>Role:</strong>
              <span>User</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="profile-content">
          <div className="content-tabs">
            <button
              className={`tab-btn ${activeTab === "overview" ? "active" : ""}`}
              onClick={() => setActiveTab("overview")}
            >
              Overview
            </button>
            <button
              className={`tab-btn ${activeTab === "orders" ? "active" : ""}`}
              onClick={() => setActiveTab("orders")}
            >
              My Orders
            </button>
            <button
              className={`tab-btn ${activeTab === "settings" ? "active" : ""}`}
              onClick={() => setActiveTab("settings")}
            >
              Settings
            </button>
          </div>

          <div className="content-card">
            {activeTab === "overview" && (
              <div>
                <h2>Welcome back, {user.name}!</h2>
                <p>
                  This is your profile dashboard. You can view your recent
                  activity and manage your account here.
                </p>
                <br />
                <p>
                  <em>More features coming soon...</em>
                </p>
              </div>
            )}
            {activeTab === "orders" && (
              <div>
                <h2>My Orders</h2>
                <p>No recent orders found.</p>
              </div>
            )}
            {activeTab === "settings" && (
              <div>
                <h2>Account Settings</h2>
                <p>Update your password and preferences here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
