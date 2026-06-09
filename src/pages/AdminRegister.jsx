import "../styles/register.css";

function AdminRegister() {
  return (
    <div className="page-container">

      <div className="left-panel">
        <div>
          <h2>🛍 Smart Retail POS</h2>

          <h1>
            Admin Management
          </h1>

          <p>
            Create and manage platform administrators
            for Smart Retail POS.
          </p>

          <ul className="features">
            <li>✓ User Management</li>
            <li>✓ Store Management</li>
            <li>✓ Staff Control</li>
            <li>✓ Reports & Analytics</li>
            <li>✓ System Settings</li>
          </ul>
        </div>
      </div>

      <div className="right-panel">

        <div className="form-card">

          <h2 className="form-title">
            Admin Registration
          </h2>

          <div className="form-grid">

            <div className="full-width">
              <label>Admin Name</label>
              <input
                className="form-control"
                type="text"
              />
            </div>

            <div>
              <label>Email</label>
              <input
                className="form-control"
                type="email"
              />
            </div>

            <div>
              <label>Phone Number</label>
              <input
                className="form-control"
                type="text"
              />
            </div>

            <div>
              <label>Password</label>
              <input
                className="form-control"
                type="password"
              />
            </div>

            <div>
              <label>Confirm Password</label>
              <input
                className="form-control"
                type="password"
              />
            </div>

          </div>

          <button className="btn">
            Register Admin
          </button>

        </div>

      </div>

    </div>
  );
}

export default AdminRegister;