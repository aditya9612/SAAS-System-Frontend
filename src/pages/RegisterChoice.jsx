import { useNavigate } from "react-router-dom";

function RegisterChoice() {
  const navigate = useNavigate();

  return (
    <div className="role-container">
      <div className="role-card">
        <h1>Smart Retail POS</h1>
        <p>Select Registration Type</p>

        <button
          className="role-btn"
          onClick={() => navigate("/admin")}
        >
          Admin Registration
        </button>

        <button
          className="role-btn"
          onClick={() => navigate("/store-owner")}
        >
          Store Owner Registration
        </button>

        <button
          className="role-btn"
          onClick={() => navigate("/staff")}
        >
          Staff Registration
        </button>
      </div>
    </div>
  );
}

export default RegisterChoice;