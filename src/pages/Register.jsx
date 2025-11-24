import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    college: "",
    course: "",
    branch: "",
    session: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/examinee", form);
      alert("Registered Successfully");
      window.location.href = "/";
    } catch (er) {
      console.log(er);
      alert("Sorry Try Again later");
    }
  };

  const [data, setData] = useState([]);
  const handlefetch = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/session");
      setData(res.data);
    } catch (er) {
      console.log(er);
    }
  };

  useEffect(() => {
    handlefetch();
  }, []);

  return (
    <div style={styles.container}>
      {/* Bubble Animation Background */}
      <ul style={styles.bubbles}>
        {Array.from({ length: 10 }).map((_, i) => (
          <li key={i}></li>
        ))}
      </ul>

      {/* Register Card */}
      <div style={styles.card}>
        {/* Header Green Section */}
        <div style={styles.header}>
          <div style={styles.logoCircle}>
            <span style={styles.logo}>📚</span>
          </div>
          <h1 style={styles.brand}>ExamPrep</h1>
        </div>

        {/* Registration Form */}
        <form method="POST" onSubmit={handleSubmit} style={styles.form}>
          <h2 style={styles.title}>Create Account</h2>
          <p style={styles.subtitle}>Register to get started</p>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <input
            type="password"
            name="password"
            placeholder="Create Password"
            value={form.password}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <input
            type="text"
            name="college"
            placeholder="College Name"
            value={form.college}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <input
            type="text"
            name="course"
            placeholder="Course"
            value={form.course}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <input
            type="text"
            name="branch"
            placeholder="Branch"
            value={form.branch}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <select
            name="session"
            onChange={handleChange}
            style={styles.input}
            required
          >
            <option value="">Select Session</option>
            {data.map((item) => (
              <option key={item._id} value={item._id}>
                {item.name}
              </option>
            ))}
          </select>

          <button type="submit" style={styles.button}>
            REGISTER
          </button>
        </form>

        <p style={styles.footerText}>
          Already have an account?{" "}
          <Link to="/login" style={styles.link}>
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}

/* ✅ Styles */
const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#111", // dark background for neon effect
    overflow: "hidden",
    position: "relative",
  },
  bubbles: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    margin: 0,
    padding: 0,
    zIndex: 0,
    overflow: "hidden",
    listStyle: "none",
  },
  card: {
    width: "380px",
    borderRadius: "20px",
    overflow: "hidden",
    background: "#fff",
    boxShadow: "0 8px 30px rgba(0,255,150,0.5)",
    position: "relative",
    //zIndex: 1,
  },
  header: {
    background: "linear-gradient(to bottom, #1e9e5c, #107c42)",
    padding: "40px 20px 40px",
    borderBottomLeftRadius: "50% 20%",
    borderBottomRightRadius: "50% 20%",
    textAlign: "center",
   
  },
  logoCircle: {
    background: "#fff",
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
  },
  logo: {
    fontSize: "28px",
    color: "#1e9e5c",
  },
  brand: {
    marginTop: "12px",
    color: "#fff",
    fontSize: "20px",
    fontWeight: "600",
  },
  form: {
    padding: "20px",
    textAlign: "center",
  },
  title: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#1e9e5c",
    marginBottom: "4px",
  },
  subtitle: {
    fontSize: "14px",
    color: "#666",
    marginBottom: "20px",
  },
  input: {
    width: "100%",
    padding: "12px",
    margin: "8px 0",
    borderRadius: "30px",
    border: "1px solid #d1d5db",
    outline: "none",
    fontSize: "15px",
    background: "#f0fdf4",
    color:"gray",
  },
  button: {
    width: "100%",
    padding: "12px",
    marginTop: "10px",
    border: "none",
    borderRadius: "30px",
    background: "#1e9e5c",
    color: "#fff",
    fontSize: "18px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "0.3s",
  },
  footerText: {
    textAlign: "center",
    fontSize: "14px",
    color: "#555",
    padding: "15px",
  },
  link: {
    color: "#1e9e5c",
    fontWeight: "600",
    textDecoration: "none",
  },
};


