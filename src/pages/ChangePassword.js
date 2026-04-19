import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function ChangePassword() {
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const res = await API.post("/auth/change-password", {
        newPassword,
      });

      //  save new token
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }

      //  Redirect to dashboard
      navigate("/dashboard");

    } catch (err) {
      setError(err.response?.data?.message || "Failed to change password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleChangePassword}>
        <h2>Change Password</h2>
        {error && <p className="error">{error}</p>}

        <div className="input-group">
          <label>New Password</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Update Password"}
        </button>
      </form>

      <style>{`
        .login-container {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          background-color: #f0f4f8;
          font-family: Arial, sans-serif;
        }
        .login-card {
          background: #fff;
          padding: 30px 25px;
          border-radius: 10px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          width: 350px;
        }
        .login-card h2 {
          text-align: center;
          margin-bottom: 20px;
          color: #007bff;
        }
        .input-group {
          margin-bottom: 15px;
        }
        .input-group label {
          display: block;
          margin-bottom: 5px;
          font-weight: bold;
        }
        .input-group input {
          width: 100%;
          padding: 10px;
          border-radius: 6px;
          border: 1px solid #ccc;
        }
        button {
          width: 100%;
          padding: 10px;
          background-color: #007bff;
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
        }
        .error {
          color: red;
          text-align: center;
          margin-bottom: 10px;
        }
      `}</style>
    </div>
  );
}

export default ChangePassword;