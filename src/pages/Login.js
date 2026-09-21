import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      const { token, mustChangePassword, user } = res.data;

      if (token) {
        localStorage.setItem("token", token);
      }

      if (user) {
        localStorage.setItem("user", JSON.stringify(user));
      }

      if (mustChangePassword) {
        navigate("/change-password");
        return;
      }

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Login failed. Please check your email and password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleLogin}>
        <h2>Hospital PMS</h2>

        <p className="login-subtitle">Sign in to your account</p>

        {error && <p className="error">{error}</p>}

        <div className="input-group">
          <label>Email</label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="input-group">
          <label>Password</label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>

      <style>{`
        .login-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background: #f0f4f8;
          font-family: Arial, sans-serif;
          padding: 20px;
          box-sizing: border-box;
        }

        .login-card {
          background: #fff;
          padding: 32px 28px;
          border-radius: 10px;
          box-shadow: 0 4px 18px rgba(0, 0, 0, 0.1);
          width: 100%;
          max-width: 380px;
          box-sizing: border-box;
        }

        .login-card h2 {
          text-align: center;
          margin: 0;
          color: #007bff;
        }

        .login-subtitle {
          text-align: center;
          color: #666;
          margin: 8px 0 24px;
        }

        .input-group {
          margin-bottom: 16px;
        }

        .input-group label {
          display: block;
          margin-bottom: 6px;
          font-weight: bold;
        }

        .input-group input {
          width: 100%;
          padding: 11px;
          border-radius: 6px;
          border: 1px solid #ccc;
          box-sizing: border-box;
          font-size: 15px;
        }

        .input-group input:focus {
          outline: none;
          border-color: #007bff;
        }

        button {
          width: 100%;
          padding: 11px;
          background: #007bff;
          color: white;
          border: none;
          border-radius: 6px;
          font-size: 16px;
          cursor: pointer;
        }

        button:hover {
          background: #0056b3;
        }

        button:disabled {
          background: #8bbce8;
          cursor: not-allowed;
        }

        .error {
          color: #dc3545;
          background: #fff0f0;
          border: 1px solid #f5c2c2;
          padding: 10px;
          border-radius: 6px;
          text-align: center;
          margin-bottom: 15px;
        }
      `}</style>
    </div>
  );
}

export default Login;