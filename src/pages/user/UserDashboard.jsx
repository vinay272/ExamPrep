import React, { useState, useEffect } from "react";
import { Link, Outlet } from "react-router";

export default function UserDashboard() {
  const [greeting, setGreeting] = useState(""); 
  const [activeMenu, setActiveMenu] = useState(""); 
  const role = localStorage.getItem("userRole");

  if (role === "user") {
    var email = localStorage.getItem("userEmail");
  } else {
    window.location.href = "/login";
  }

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("🌅 Good Morning");
    else if (hour < 18) setGreeting("☀️ Good Afternoon");
    else setGreeting("🌙 Good Evening");
  }, []);

  const handlelogout = ()=>{
    localStorage.removeItem('userEmail')
    localStorage.removeItem('userRole')
    localStorage.removeItem('userId')
    window.location.href='/'   
  }

  const menuItems = [
    { name: "📝 My Exams", path: "/userdash/myexams" },
    { name: "📊 My Results", path: "/userdash/myresults" },
    { name: "💬 Message", path: "/userdash/message" },
    { name: "🔑 Change Password", path: "/userdash/changepassword" },
    { name: "🚪 Logout", path: "/logout" },
  ];

  return (
    <>
      {/* CSS directly inside this component */}
      <style>{`
        .menu-link {
          display: block;
          padding: 15px 15px;
          margin-bottom: 12px;
          border-radius: 12px;
          color: white;
          text-decoration: none;
          transition: background-color 0.3s ease, box-shadow 0.3s ease;
        }
        .menu-link:hover {
          background-color: rgba(255, 255, 255, 0.2);
          box-shadow: 0 0 10px cyan;
        }
        .menu-link.active {
          background-color: rgba(255, 255, 255, 0.25);
          font-weight: bold;
          box-shadow: 0 0 12px lime;
        }
      `}</style>

      <div style={styles.container}>
        {/* Sidebar */}
        <div style={styles.sidebar}>
          <div style={styles.sidebarTitle}>📚 Exam Prep
            <div
              style={{
                height: "3px",
                width: "220px",
                backgroundColor: "white",
                margin: "10px auto 0",
              }}
            ></div>
          </div>

          {menuItems.map((item, index) =>
            item.name === "Logout" ? (
              <Link
                key={index}
                to="#"
                className={`menu-link ${activeMenu === item.name ? "active" : ""}`}
                onClick={() => {
                  localStorage.removeItem("authToken");
                  sessionStorage.clear();
                  window.location.href = "/login";
                }}
              >
                {item.name}
              </Link>
            ) : (
              <Link
                key={index}
                to={item.path}
                className={`menu-link ${activeMenu === item.name ? "active" : ""}`}
                onClick={() => setActiveMenu(item.name)}
              >
                {item.name}
              </Link>
            )
          )}
        </div>

        {/* Main Content */}
        <div style={styles.mainContent}>
          <div style={styles.header}>
            <h2 style={styles.headerTitle}>{greeting}👋</h2>
            <h2 style={styles.headerTitle}>🧑‍💻 User Dashboard</h2>
          </div>

          <div style={styles.contentCard}>
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}

const styles = {
  container: {
    overflow: "hidden",
    display: "flex",
    height: "100vh",
    background:
      "url(https://t4.ftcdn.net/jpg/05/34/82/29/360_F_534822913_Zz0re8h7K3AykBSUKCYHRpMOlQcMrupo.jpg)",
    fontFamily: "Arial, sans-serif",
  },
  sidebar: {
    width: "260px",
    background: "rgba(255, 255, 255, 0.15)",
    backdropFilter: "blur(15px)",
    color: "#fff",
    padding: "30px",
    display: "flex",
    flexDirection: "column",
    borderRight: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "0 20px 20px 0",
    boxShadow: "4px 0 20px rgba(0,0,0,0.1)",
  },
  sidebarTitle: {
    fontSize: "26px",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: "20px",
    color: "#fff",
    letterSpacing: "1px",
  },
  mainContent: {
    flex: 1,
    padding: "25px",
    background: "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(10px)",
    overflowY: "auto",
  },
  header: {
    height: "85px",
    background: "rgba(255, 255, 255, 0.2)",
    backdropFilter: "blur(10px)",
    borderRadius: "12px",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 20px",
    marginBottom: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  headerTitle: {
    fontSize: "22px",
    fontWeight: "600",
    color: "#fff",
  },
  contentCard: {
    background: "rgba(255, 255, 255, 0.2)",
    backdropFilter: "blur(12px)",
    padding: "25px",
    borderRadius: "16px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
    color: "#fff",
  },
};
