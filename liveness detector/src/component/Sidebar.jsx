import {
  HiOutlineSquares2X2,
  HiOutlineVideoCamera,
  HiOutlineDocumentText,
  HiOutlineCog6Tooth,
} from "react-icons/hi2";
import { FaFingerprint, FaUserShield } from "react-icons/fa6";
import { FiHelpCircle, FiLogOut } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  return (
    <div className="sidebar">
      <div>
        <div className="sidebar-logo">
          <div className="logo-icon">
            <FaFingerprint />
          </div>

          <div>
            <h2>TrustEngine v2</h2>
            <p>CLINICAL PRECISION</p>
          </div>
        </div>

        <button className="quick-btn">
          <FaFingerprint />
          Quick Scan
        </button>

        <div className="menu">
          <div
            className="menu-item active"
            onClick={() => navigate("/dashboard")}
          >
            <HiOutlineSquares2X2 />
            Dashboard
          </div>

          <div className="menu-item">
            <HiOutlineVideoCamera />
            Live Capture
          </div>

          <div
            className="menu-item"
            onClick={() => navigate("/log")}
          >
            <HiOutlineDocumentText />
            Logs
          </div>

          <div
  className="menu-item"
  onClick={() => navigate("/admin")}
>
  <FaUserShield />
  Admin
</div>

          <div
  className="menu-item"
  onClick={() => navigate("/settings")}
>
  <HiOutlineCog6Tooth />
  Settings
</div>
        </div>
      </div>

      <div className="bottom-menu">
        <div className="menu-item">
          <FiHelpCircle />
          Help Center
        </div>

        <div
          className="menu-item"
          onClick={() => navigate("/")}
        >
          <FiLogOut />
          Logout
        </div>
      </div>
    </div>
  );
}

export default Sidebar;