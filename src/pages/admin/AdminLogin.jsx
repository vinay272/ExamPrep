import axios from 'axios';
import React, { useState } from "react";

export default function AdminLogin() {

const [form, setForm] =  useState({
  email:'',
  password:''
});
  const handleChange = (e) => {
    setForm({...form,[e.target.name]:e.target.value});
  }
  const handleSubmit = async(e)=>{
    e.preventDefault();
    const res = await axios.post('http://localhost:5000/api/admin/login',form);
    if(res.data.message=="Login Successfully"){
      alert("Login Successfully");
      localStorage.setItem('adminEmail',res.data.admin.email);
      localStorage.setItem('id',res.data.admin.id);
      localStorage.setItem('role',res.data.admin.role);
      window.location.href='/addash'
    }
    
  };
 return (
    <div style={styles.container}>
      <div style={styles.formBox}>
        <h2 style={styles.title}>Admin Login</h2>
        <form method='POST'onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter Email"
            name='email'
            onChange={handleChange}
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Enter Password"
            name='password'
            onChange={handleChange}
            style={styles.input}
          />
          <button
            type="submit"
            style={styles.button}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#45a049")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#4CAF50")}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
const styles = {
  container: {
    fontFamily: "Poppins, Arial, sans-serif",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    overflow: "hidden",
    position: "relative",
  },

  // floating glowing background effect
  containerBefore: {
    content: '""',
    position: "absolute",
    width: "300px",
    height: "300px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.15)",
    top: "10%",
    left: "20%",
    animation: "float 8s ease-in-out infinite",
  },

  formBox: {
    background: "rgba(255,255,255,0.15)",
    padding: "40px 30px",
    borderRadius: "16px",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
    width: "320px",
    backdropFilter: "blur(12px)",
    textAlign: "center",
    color: "#fff",
    animation: "fadeIn 1.2s ease-in-out",
  },

  title: {
    marginBottom: "20px",
    fontSize: "26px",
    fontWeight: "600",
    color: "#fff",
  },

  input: {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "8px",
    border: "none",
    outline: "none",
    fontSize: "15px",
    background: "rgba(255,255,255,0.2)",
    color: "#fff",
    transition: "0.3s ease",
  },

  button: {
    width: "100%",
    padding: "12px",
    marginTop: "15px",
    border: "none",
    borderRadius: "8px",
    background: "linear-gradient(135deg, #43e97b, #38f9d7)",
    color: "#fff",
    fontSize: "18px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease-in-out",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
  },
};
