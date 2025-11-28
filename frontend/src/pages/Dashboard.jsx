import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Dashboard() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div style={styles.layout}>
      {/* ---- LEFT SIDEBAR ---- */}
      <aside style={styles.sidebar}>
        <h2 style={styles.logo}>User Panel</h2>
        <ul style={styles.menu}>
          <li style={styles.menuItem}>🏠 Dashboard</li>
          <li style={styles.menuItem}>👤 Profile</li>
          <li style={styles.menuItem}>⚙️ Settings</li>
        </ul>
      </aside>

      {/* ---- MAIN CONTENT ---- */}
      <div style={styles.mainContent}>
        {/* ---- TOP NAVBAR ---- */}
        <div style={styles.topBar}>
          <h3 style={styles.topTitle}>Dashboard</h3>
          <button style={styles.logoutButton} onClick={logout}>
            Logout
          </button>
        </div>

        {/* ---- USER CARDS ---- */}
        <div style={styles.cardsWrapper}>
          <div style={styles.card}>
            <h2>User Information</h2>
            <p><strong>Name:</strong> {user?.name}</p>
            <p><strong>Email:</strong> {user?.email}</p>
          </div>

          <div style={styles.card}>
            <h2>Profile Stats</h2>
            <p>
              <strong>Joined:</strong>{" "}
              {user?.createdAt ? new Date(user.createdAt).toDateString() : "N/A"}
            </p>
            <p><strong>Status:</strong> Active</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  layout: {
    display: "flex",
    minHeight: "100vh",
    backgroundColor: "#f5f6fa",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },

  /* Sidebar */
  sidebar: {
    width: "260px",
    backgroundColor: "#2f3640",
    color: "#fff",
    padding: "20px",
  },
  logo: {
    fontSize: "22px",
    fontWeight: "bold",
    marginBottom: "30px",
    textAlign: "center",
  },
  menu: {
    listStyle: "none",
    padding: 0,
  },
  menuItem: {
    padding: "12px",
    marginBottom: "10px",
    backgroundColor: "#353b48",
    borderRadius: "6px",
    cursor: "pointer",
  },

  /* Main area */
  mainContent: {
    flex: 1,
    padding: "30px",
  },

  /* Topbar */
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
  },
  topTitle: {
    fontSize: "24px",
    color: "#2f3640",
  },
  logoutButton: {
    padding: "10px 20px",
    backgroundColor: "#e84118",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  /* Cards */
  cardsWrapper: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
  },
  card: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    flex: "1 1 300px",
  },
};

export default Dashboard;
