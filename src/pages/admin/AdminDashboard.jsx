import React, { useState, useEffect } from "react";
import {Link, Outlet, useLocation  } from "react-router-dom";


export default function AdminDashboard() {
  const [activeMenu, setActiveMenu] = useState("Session");
  const [greeting, setGreeting] = useState("");  
  const role = localStorage.getItem('userRole');
  useEffect(() => {
  if (role !== "user"){
    // var email = localStorage.getItem('userEmail');
  // }
  // else{
    window.location.href = '/login'
  }
   }, [role]);
  // ⭐ Greeting function
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("🌅 Good Morning");
    else if (hour < 18) setGreeting("☀️ Good Afternoon");
    else setGreeting("🌙 Good Evening");
  }, []);

   
  const menuItems = [
    { name: "🗓️ Session", path: "/addash/Session" },
    { name: "📘 Subject", path: "/addash/subject" },
    { name: "👥 Examinee", path: "/addash/examinee" },
    { name: "📝 Examination", path: "/addash/examination" },
    { name: "❓ Question Bank", path: "/addash/questionbank" },
    { name: "📊 Report Generation", path: "/addash/reportGeneration" },
    { name: "🔑 Change Password", path: "/addash/changepassword" },
    { name: "💬 Message",path:"/addash/messagereply"},
    { name: "🚪 Logout" },
  ];
  const handleLogout = () => {
    localStorage.removeItem("authToken");
    sessionStorage.clear();
    window.location.href = "/adlogin"; // Redirect
  };


  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.sidebarTitle}>📚 Exam Prep
          <div style={{height: "3px", width: "220px", backgroundColor:"white", margin: "10px auto 0"}}> </div>
                           
        </div>
        {menuItems.map((item, index) => 
          item.name === "🚪 Logout" ? (
    <Link
      key={index}
      to="#"
      style={styles.menuItem}
      //{{
        //...styles.menuItem,
        //...(location.pathname === item ? styles.activeMenu : {}),
      //}}
      onMouseOver={(e) =>
              (e.target.style.backgroundColor = "rgba(255,255,255,0.2)")
            }
            onMouseOut={(e) =>
              (e.target.style.backgroundColor =
                activeMenu === item ? "#007bff" : "transparent")
            }
      onClick={handleLogout}
      //   // ✅ Logout logic
      //   localStorage.removeItem("authToken"); 
      //   sessionStorage.clear();

      //   // Redirect to login page
      //   window.location.href = "/adlogin";
      // }}
    >
      {item.name}
    </Link>
  ) : (
          <Link
            key={index}
            to={item.path}
            style={{
              ...styles.menuItem,
              ...(location.pathname === item ? styles.activeMenu : {}),
            }}
            onMouseOver={(e) =>
              (e.target.style.backgroundColor = "rgba(255,255,255,0.2)")
            }
            onMouseOut={(e) =>
              (e.target.style.backgroundColor =
                activeMenu === item ? "#007bff" : "transparent")
            }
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
          <h2 style={styles.headerTitle}>🧑‍💻 Admin Dashboard</h2>
        </div>

        <div style={styles.contentCard}>
          
         <Outlet/>
          
          
        </div>
      </div>
    </div>
  );
}
const styles = {
  container: {
    overflow: "hidden",
    display: "flex",
    height: "100vh",
    backgound:"",
    //background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
    background:"url(https://t4.ftcdn.net/jpg/05/34/82/29/360_F_534822913_Zz0re8h7K3AykBSUKCYHRpMOlQcMrupo.jpg)",
    fontFamily: "'Poppins', sans-serif", // ⭐ Updated font
  },
  sidebar: {
    width: "260px",
    background: "rgba(255, 255, 255, 0.15)",
    backdropFilter: "blur(15px)",
    color: "#fff",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    borderRight: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "0 20px 20px 0",
    boxShadow: "4px 0 20px rgba(0,0,0,0.1)",
  },
  sidebarTitle: {
    fontSize: "30px",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: "5px",
    color: "#fff",
    letterSpacing: "1px",
  },
  menuItem: {
    color: "white",
    padding: "10px 25px",
    cursor: "pointer",
    borderRadius: "12px",
    marginBottom: "12px",
    transition: "all 0.3s ease",
    textDecoration: "none",
    display: "flex",
    alignItems: "center",
    gap: "12px", // ⭐ spacing between icon and text
  },
  activeMenu: {
    backgroundColor: "rgba(121, 166, 235, 0.25)",
    backdropFilter: "blur(12px)",
    transform: "scale(1.03)",
    
  },
  icon: {
    fontSize: "18px",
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
    background: "rgba(255, 255, 255, 0.15)",
    backdropFilter: "blur(15px)",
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
    fontSize: "28px",
    fontWeight: "600",
    color: "#fff",
  },
   collapseBtn: {
    backgroundColor: "rgba(255,255,255,0.3)",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    cursor: "pointer",
    borderRadius: "8px",
    transition: "0.3s",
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