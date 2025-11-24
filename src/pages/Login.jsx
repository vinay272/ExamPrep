import axios from "axios";
import React, { useState } from "react";
import { Link } from "react-router-dom";

const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/examinee/login", form);
      if (res.data.message === "Login Successfully") {
        localStorage.setItem("userEmail", res.data.user.email);
        localStorage.setItem("userId", res.data.user.id);
        localStorage.setItem("userRole", res.data.user.role);
        window.location.href = "/userdash";
      } else {
        console.log(res);
      }
    } catch (er) {
      console.log(er);
      alert("Sorry Try Again");
    }
  };

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.wrapper}>
        {/* Left Panel */}
        <div style={styles.leftPanel}>
          <div style={styles.logoCircle}>📚</div>
          <h2 style={{ color: "#fff", margin: "15px 0" }}>ExamPrep</h2>
          <h1 style={{ color: "#fff", marginBottom: "20px " }}>Welcome Back!</h1>
          {/* <p style={styles.leftText}>
            To stay connected with us please login with your personal info
          </p> */}
        </div>

        {/* Right Panel */}
        <div style={styles.rightPanel}>
          <h1 style={{ color: "#1d6b40", marginBottom: "10px" }}>Welcome</h1>
          <p style={{ marginBottom: "20px" }}>
            Login in to your account to continue
          </p>

          <form method="POST" onSubmit={handleSubmit} style={styles.form}>
            <input
              type="email"
              name="email"
              placeholder="Email............."
              onChange={handleChange}
              required
              style={styles.input}
            />
            <input
              type="password"
              name="password"
              placeholder="Password............."
              onChange={handleChange}
              required
              style={styles.input}
            />
            
            <button type="submit" style={styles.loginBtn}>LOG IN</button>
          </form>

          <p style={{ marginTop: "10px" }}>
            Don’t have an account?{" "}
            <Link to="/register" style={{ color: "#1d6b40", fontWeight: "600" }}>
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  pageWrapper: {
    background: "#616360ff", // outer gray bg
    //background: "linear-gradient( #0d9b66, #2dbb70)",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  wrapper: {
    display: "flex",
    width: "400px",
    height: "400px",
    borderRadius: "15px",
    overflow: "hidden",
    background: "#fff",
    //boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
  },
  leftPanel: {
    flex: 1,
    background: "linear-gradient( #0d9b66, #2dbb70)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: "6px",
    textAlign: "center",
    clipPath: "ellipse(90% 45% at 10% 50%)", // curve banane ka magic
  },
  logoCircle: {
    margin:"10px",
    width: "60px",
    height: "60px",
    background: "#fff",
    borderRadius: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "28px",
    color: "#1d6b40",
    fontWeight: "bold",
  },
  leftText: {
    color: "#e8f5ec",
    margin: "15px 0",
    fontSize: "14px",
    lineHeight: "1.5",
    maxWidth: "260px",
  },
  
  rightPanel: {
    flex: 1,
    background: "#fff",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: "10px",
    textAlign: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    width: "80%",
    maxWidth: "280px",
  },
  input: {
    padding: "12px 15px",
    margin: "8px 0",
    borderRadius: "25px",
    border: "none",
    outline: "none",
    fontSize: "14px",
    background: "#e8f5ec",
    textAlign: "center",
  },
  
  loginBtn: {
    marginTop: "10px",
    padding: "8px",
    border: "none",
    borderRadius: "25px",
    background: "#1d6b40",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "0.3s",
  },
};

export default Login;
