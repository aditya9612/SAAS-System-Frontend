import "../styles/register.css";

function StoreOwnerRegister() {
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
              />
            </div>

            <div>
              <label>GST Number</label>
              <input
                className="form-control"
                type="text"
              />
            </div>

            <div>
              <label>Owner Name</label>
              <input
                className="form-control"
                type="text"
              />
            </div>

            <div>
              <label>Mobile Number</label>
              <input
                className="form-control"
                type="text"
              />
            </div>

            <div className="full-width">
              <label>Email</label>
              <input
                className="form-control"
                type="email"
              />
            </div>

            <div className="full-width">
              <label>Owner Address</label>
              <textarea
                className="form-control"
                rows="4"
              />
            </div>

          </div>

          <button className="btn">
            Next →
          </button>

        </div>
      </div>

    </div>
  );
}

export default StoreOwnerRegister;