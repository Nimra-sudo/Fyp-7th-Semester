import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function Dashboard() {
  return (
    <div className="dashboard-page">
      <Sidebar />

      <div className="dashboard-content">
        <Navbar />

        {/* Top Cards */}
        <div className="stats-row">
          <div className="stat-card">
            <p>TODAY'S AUTHS</p>
            <h2>14.2k</h2>
          </div>

          <div className="stat-card">
            <p>SUCCESSFUL</p>
            <h2>13.8k</h2>
          </div>

          <div className="stat-card failed">
            <p>FAILED ATTEMPTS</p>
            <h2>412</h2>
          </div>

          <div className="stat-card">
            <p>REAL FACES</p>
            <h2>13.9k</h2>
          </div>

          <div className="stat-card spoof">
            <p>SPOOF / FAKE</p>
            <h2>284</h2>
          </div>
        </div>

        {/* Charts Section */}
        <div className="middle-section">
          <div className="activity-card">
            <h2>Activity Trends</h2>
            <p>Authentication volume over last 24 hours</p>

            <div className="fake-chart">
              <div className="line"></div>
            </div>
          </div>

          <div className="analysis-card">
            <h2>Analysis Breakdown</h2>
            <p>Classification distribution</p>

            <div className="circle-chart">
              <div className="circle-inner">
                <h1>97%</h1>
                <span>Authentic</span>
              </div>
            </div>

            <div className="legend">
              <p>🔵 Verified Real &nbsp;&nbsp; 13.9k</p>
              <p>🟤 Detected Spoof &nbsp;&nbsp; 284</p>
              <p>⚪ Inconclusive &nbsp;&nbsp; 16</p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="bottom-section">
          <div className="table-card">
            <div className="table-header">
              <h2>Recent Authentications</h2>
              <span>View All Logs</span>
            </div>

            <table>
              <thead>
                <tr>
                  <th>TIMESTAMP</th>
                  <th>SESSION ID</th>
                  <th>SCORE</th>
                  <th>RESULT</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>10:42:05</td>
                  <td>sess_8f92a1b...</td>
                  <td>0.98</td>
                  <td>
                    <button className="pass-btn">Pass</button>
                  </td>
                </tr>

                <tr>
                  <td>10:41:12</td>
                  <td>sess_3c44d9f...</td>
                  <td>0.95</td>
                  <td>
                    <button className="pass-btn">Pass</button>
                  </td>
                </tr>

                <tr>
                  <td>10:38:55</td>
                  <td>sess_99a1b2c...</td>
                  <td>0.12</td>
                  <td>
                    <button className="spoof-btn">
                      Spoof Detected
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="alerts-card">
            <h2>System Alerts</h2>

            <div className="alert-box">
              <h4>Model Update Available</h4>
              <p>
                v2.4 weights are ready for deployment.
                Expected accuracy increase: +0.2%.
              </p>
            </div>

            <div className="alert-box warning">
              <h4>Elevated Spoof Attempts</h4>
              <p>
                Spike detected from IP range
                192.168.x.x.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;