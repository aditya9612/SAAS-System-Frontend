import { useState } from "react";
import "../styles/register.css";

function StoreOwnerRegister() {
  const [formData, setFormData] = useState({
    storeName: "",
    gstNumber: "",
    ownerName: "",
    mobile: "",
    email: "",
    address: "",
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
    const mobileRegex = /^[0-9]{10}$/;

    if (!formData.storeName.trim()) {
      newErrors.storeName = "Store name is required";
    }

    if (!formData.gstNumber.trim()) {
      newErrors.gstNumber = "GST number is required";
    }

    if (!formData.ownerName.trim()) {
      newErrors.ownerName = "Owner name is required";
    }

    if (!mobileRegex.test(formData.mobile)) {
      newErrors.mobile =
        "Mobile number must be exactly 10 digits";
    }

    if (!emailRegex.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSuccess(
        "✅ Store Owner Registered Successfully!"
      );

      setFormData({
        storeName: "",
        gstNumber: "",
        ownerName: "",
        mobile: "",
        email: "",
        address: "",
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

          <h1>
            All-in-One Solution
            <br />
            for Your Retail Business
          </h1>

          <p>
            Manage billing, inventory,
            customers and sales from one
            platform.
          </p>

          <ul className="features">
            <li>✓ GST Billing</li>
            <li>✓ Inventory Management</li>
            <li>✓ Customer Management</li>
            <li>✓ Sales Reports</li>
            <li>✓ Multi Store Support</li>
          </ul>
        </div>
      </div>

      <div className="right-panel">
        <div className="form-card">
          <h2 className="form-title">
            Store Owner Registration
          </h2>

          <div className="form-grid">

            <div>
              <label>Store Name</label>
              <input
                className="form-control"
                type="text"
                name="storeName"
                value={formData.storeName}
                onChange={handleChange}
              />
              {errors.storeName && (
                <p className="error">
                  {errors.storeName}
                </p>
              )}
            </div>

            <div>
              <label>GST Number</label>
              <input
                className="form-control"
                type="text"
                name="gstNumber"
                value={formData.gstNumber}
                onChange={handleChange}
              />
              {errors.gstNumber && (
                <p className="error">
                  {errors.gstNumber}
                </p>
              )}
            </div>

            <div>
              <label>Owner Name</label>
              <input
                className="form-control"
                type="text"
                name="ownerName"
                value={formData.ownerName}
                onChange={handleChange}
              />
              {errors.ownerName && (
                <p className="error">
                  {errors.ownerName}
                </p>
              )}
            </div>

            <div>
              <label>Mobile Number</label>
              <input
                className="form-control"
                type="text"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
              />
              {errors.mobile && (
                <p className="error">
                  {errors.mobile}
                </p>
              )}
            </div>

            <div className="full-width">
              <label>Email</label>
              <input
                className="form-control"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && (
                <p className="error">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="full-width">
              <label>Owner Address</label>
              <textarea
                className="form-control"
                rows="4"
                name="address"
                value={formData.address}
                onChange={handleChange}
              />
              {errors.address && (
                <p className="error">
                  {errors.address}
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
            Next →
          </button>

        </div>
      </div>
    </div>
  );
}

export default StoreOwnerRegister;