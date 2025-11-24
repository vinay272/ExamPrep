import axios from 'axios';
import React from 'react'
import { useState } from 'react';

const Changepassword = () => {
    const id = localStorage.getItem('userId');
    const [form, setForm] = useState({
        op:'',
        np:'',
        cnp:''
    })
    const handleChange = (e)=>{
        setForm({...form,[e.target.name]:e.target.value})
    }
    const handleSubmit = async(e)=>{
        e.preventDefault();
        try{
            const res = await axios.put(`http://localhost:5000/api/examinee/change/${id}`,form)
            alert( res.data.message)
        }
        catch(er){
            console.log(er)
            alert( res.data.message)
        }
    }
  return (
    <div style={styles.container}>
      <div style={styles.formBox}>
        <h2 style={styles.title}>Change Password </h2>
        <form method="POST" onSubmit={handleSubmit}>
          <input
            type="text"
            name="op"
            placeholder="Enter Old Password "
            value={form.name}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <input
            type="text"
            name="np"
            placeholder="Enter New Password"
            value={form.email}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <input
            type="text"
            name="cnp"
            placeholder="Enter Confirm Password"
            value={form.password}
            onChange={handleChange}
            required
            style={styles.input}
          />
           <button
            type="submit"
            style={styles.button}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#45a049")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#4CAF50")}
          >
            Update
          </button>
          </form>
        </div>  
        </div>  
  )
};
const styles = {
  container: {
  //background:"#fcfdfeff",
  fontFamily: "Poppins, Arial, sans-serif",
  minHeight: "5vh",   
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  overflowY: "auto",   
  padding: "40px 20px", 
  position: "relative",
},

  formBox: {
  background: "rgba(78, 1, 194, 0.65)",
  padding: "20px 50px",
  borderRadius: "16px",
  boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
  width: "300px",
  maxWidth: "90%",        
  backdropFilter: "blur(12px)",
  textAlign: "center",
  color: "#fff",
  animation: "fadeIn 1.2s ease-in-out",
  margin: "20px",       
},

  title: {
    textAlign:"center",
    marginBottom: "15px",
    fontSize: "28px",
    fontWeight: "600",
    color: "#fff",
  },

  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "8px",
    border: "none",
    outline: "none",
    fontSize: "15px",
    background: "rgba(255,255,255,0.2)",
    color: "#2e2d2dff",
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

export default Changepassword;
