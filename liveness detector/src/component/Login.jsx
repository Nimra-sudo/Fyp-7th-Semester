import "../App.css";
import { FaUser, FaLock, FaFingerprint } from "react-icons/fa";
import { FiLogIn } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="login-page">
      {/* Left Side */}
      <div className="left-panel">
        <div className="brand-content">
          <div className="logo-box">
            <FaFingerprint />
          </div>

          <div>
            <h1>SecureFace AI</h1>
            <p>
              Enterprise-grade biometric authentication platform.
              Protecting critical infrastructure with clinical precision
              and zero-trust verification models.
            </p>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="right-panel">
        <div className="login-card">
          <h2>System Access</h2>
          <p className="sub-text">
            Please authenticate to continue to your dashboard.
          </p>

          <div className="input-group">
            <label>Username or ID</label>
            <div className="input-box">
              <FaUser className="icon" />
              <input
                type="text"
                placeholder="Enter your credentials"
              />
            </div>
          </div>

          <div className="input-group">
            <div className="password-head">
              <label>Password</label>
              <span>Forgot Password?</span>
            </div>

            <div className="input-box">
              <FaLock className="icon" />
              <input
                type="password"
                placeholder="••••••••"
              />
            </div>
          </div>

          {/* Login Button */}
          <button
            className="login-btn"
            onClick={() => navigate("/dashboard")}
          >
            <FiLogIn />
            Login
          </button>

          <div className="divider">
            <span></span>
            <p>or</p>
            <span></span>
          </div>

          <button className="admin-btn">
            <FaFingerprint />
            Admin Login
          </button>

          <p className="footer-text">
            Protected by SecureFace AI TrustEngine v2
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;