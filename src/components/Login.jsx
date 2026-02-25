import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AuthPage() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");

    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (isLogin) {
      // LOGIN LOGIC
      const user = users.find(
        (u) =>
          u.email === formData.email &&
          u.password === formData.password
      );

      if (user) {
        setMessage("Login successful");
        localStorage.setItem("currentUser", JSON.stringify(user));
        setTimeout(() => {
          navigate("/add-product");
        }, 1000);
      } else {
        setMessage("Invalid email or password");
      }
    } else {
      // SIGNUP LOGIC
      const userExists = users.find(
        (u) => u.email === formData.email
      );

      if (userExists) {
        setMessage("User already exists");
        return;
      }

      users.push(formData);
      localStorage.setItem("users", JSON.stringify(users));
      localStorage.setItem("currentUser", JSON.stringify(formData));
      setMessage("Signup successful");
      setTimeout(() => {
        navigate("/add-product");
      }, 1000);
    }

    setFormData({
      name: "",
      email: "",
      password: "",
    });
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow p-4" style={{ width: "400px" }}>
        <h3 className="text-center mb-4">
          {isLogin ? "Login" : "Sign Up"}
        </h3>

        {message && (
          <div className="alert alert-info text-center">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="mb-3">
            <label className="form-label">Email address</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <div className="text-center mt-3">
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}
          <button
            type="button"
            className="btn btn-link p-0 ms-1"
            onClick={() => {
              setIsLogin(!isLogin);
              setMessage("");
            }}
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </div>
      </div>
    </div>
  );
}