// Profile.js
import React, { useContext } from "react";
import { AuthContext } from "./AuthContext";

function Profile() {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <h3>Please log in to see your profile</h3>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Profile</h2>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
    </div>
  );
}

export default Profile;
