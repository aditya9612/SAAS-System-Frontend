import "../styles/register.css";

function StaffRegister() {
  return (
    <div className="page-container">

      <div className="left-panel">
        <div>
          <h2>🛍 Smart Retail POS</h2>

          <h1>
            Staff Registration
          </h1>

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
              <label>Role</label>
              <select className="form-control">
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
            Register Staff
          </button>

        </div>

      </div>

    </div>
  );
}

export default StaffRegister;