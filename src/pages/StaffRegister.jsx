import { useState } from "react";
import "../styles/register.css";

function StaffRegister() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "Cashier",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    let newErrors = {};

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

    if (!formData.name.trim()) {
      newErrors.name = "Staff name is required";
    }

    if (!emailRegex.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = "Phone number must be exactly 10 digits";
    }

    if (!passwordRegex.test(formData.password)) {
      newErrors.password =
        "Password must contain uppercase, lowercase, number and be at least 8 characters";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSuccess("✅ Staff Registered Successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        role: "Cashier",
        password: "",
        confirmPassword: "",
      });

      setTimeout(() => {
        setSuccess("");
      }, 3000);
    }
  };

  return (
    <div className="page-container">
      <div className="left-panel">
        <div>
          <h2>🛍 Smart Retail POS</h2>

          <h1>Staff Registration</h1>

          <p>
            Add staff members to your store and
            manage daily operations efficiently.
          </p>

          <ul className="features">
            <li>✓ Cashier Management</li>
            <li>✓ Inventory Control</li>
            <li>✓ Sales Tracking</li>
            <li>✓ Role Based Access</li>
            <li>✓ Secure Login</li>
          </ul>
        </div>
      </div>

      <div className="right-panel">
        <div className="form-card">
          <h2 className="form-title">
            Staff Registration
          </h2>

          <div className="form-grid">
            <div>
              <label>Staff Name</label>
              <input
                className="form-control"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter staff name"
              />
              {errors.name && (
                <p className="error">{errors.name}</p>
              )}
            </div>

            <div>
              <label>Email</label>
              <input
                className="form-control"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
              />
              {errors.email && (
                <p className="error">{errors.email}</p>
              )}
            </div>

            <div>
              <label>Phone Number</label>
              <input
                className="form-control"
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
              />
              {errors.phone && (
                <p className="error">{errors.phone}</p>
              )}
            </div>

            <div>
              <label>Role</label>
              <select
                className="form-control"
                name="role"
                value={formData.role}
                onChange={handleChange}
              >
                <option>Cashier</option>
                <option>Manager</option>
                <option>Inventory Staff</option>
              </select>
            </div>

            <div>
              <label>Password</label>
              <input
                className="form-control"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
              />
              {errors.password && (
                <p className="error">
                  {errors.password}
                </p>
              )}
            </div>

            <div>
              <label>Confirm Password</label>
              <input
                className="form-control"
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm password"
              />
              {errors.confirmPassword && (
                <p className="error">
                  {errors.confirmPassword}
                </p>
              )}
            </div>
          </div>

          {success && (
            <p className="success">
              {success}
            </p>
          )}

          <button
            className="btn"
            onClick={handleSubmit}
          >
            Register Staff
          </button>
        </div>
      </div>
    </div>
  );
}

export default StaffRegister;