import React, { useState } from "react";
import Dashboard from "./Dashboard";

const Admin = () => {
  const [user, setUser] = useState(() => {
    const savedUser = sessionStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const handleLogin = (event) => {
    event.preventDefault();
    const { username, password } = event.target;
    if (username.value === "admin" && password.value === "password") {
      const loggedInUser = {
        username: username.value,
        password: password.value,
      };
      setUser(loggedInUser);
      sessionStorage.setItem("user", JSON.stringify(loggedInUser));
    }
  };

  const handleLogout = () => {
    setUser(null);
    sessionStorage.removeItem("user"); // Remove the user from sessionStorage
  };

  return (
    <div>
      {user ? (
        <Dashboard onLogout={handleLogout} />
      ) : (
        <form onSubmit={handleLogin}>
          <input type="text" placeholder="Username" name="username" required />
          <input
            type="password"
            placeholder="Password"
            name="password"
            required
          />
          <button type="submit">Login</button>
        </form>
      )}
    </div>
  );
};

export default Admin;
