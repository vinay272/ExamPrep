import React,{useState} from 'react'
import axios from 'axios'

const AdminChangepassword = () => {
 const id = localStorage.getItem('id');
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
            const res = await axios.put(`http://localhost:5000/api/admin/change/${id}`,form)
            alert( res.data.message)
        }
        catch(er){
            console.log(er)
            alert("Something went wrong")
        }
    }
  return (
    <div style={styles.container}>
      
      {/* Left: Change Password Form */}
      <div style={styles.formBox}>
        <h2 style={styles.title}>Change Password</h2>
        <form method="POST" onSubmit={handleSubmit}>
          
          <div style={styles.inputWrapper}>
            <span style={styles.icon}>🔑</span>
            <input
              type="password"
              name="op"
              placeholder="Enter Old Password"
              value={form.op}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.inputWrapper}>
            <span style={styles.icon}>🔒</span>
            <input
              type="password"
              name="np"
              placeholder="Enter New Password"
              value={form.np}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.inputWrapper}>
            <span style={styles.icon}>🛡️</span>
            <input
              type="password"
              name="cnp"
              placeholder="Confirm Password"
              value={form.cnp}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

           <button
            type="submit"
            style={styles.button}
            onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
            onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
          >
            Update
          </button>
        </form>
      </div>  

      <div style={styles.infoBox}>
        <h3 style={styles.infoTitle}>Password Security Tips 🔒</h3>
        <ul style={styles.infoList}>
          <li>🔢 Use at least 8+ characters.</li>
          <li>🔠 Include uppercase, numbers & symbols.</li>
          <li>🚫 Avoid reusing old passwords.</li>
          <li>⏰ Change passwords regularly.</li>
        </ul>
      </div>

    </div>  
  )
}

const styles = {
  container: {
    fontFamily: "Poppins, Arial, sans-serif",
    minHeight: "100vh",   
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "40px",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #ece9e6, #ffffff)",
    overflowY: "auto",   
    padding: "40px 20px", 
    borderRadius:"16px"
  },

  formBox: {
    background: "linear-gradient(135deg, rgba(106, 0, 255, 0.65), rgba(0, 191, 255, 0.71))",
    padding: "40px 50px",
    borderRadius: "20px",
    boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
    width: "100%",
    maxWidth: "400px",        
    backdropFilter: "blur(14px)",
    textAlign: "center",
    color: "#fff",
    animation: "fadeIn 1.2s ease-in-out",
    margin: "auto",       
  },

  title: {
    marginBottom: "25px",
    fontSize: "28px",
    fontWeight: "600",
    color: "#fff",
    letterSpacing: "1px",
  },

  inputWrapper: {
    display: "flex",
    alignItems: "center",
    background: "rgba(255,255,255,0.15)",
    borderRadius: "10px",
    padding: "10px",
    margin: "12px 0",
  },

  icon: {
    marginRight: "8px",
    fontSize: "18px",
  },

  input: {
    flex: 1,
    border: "none",
    outline: "none",
    fontSize: "15px",
    background: "transparent",
    color: "#fff",
    padding: "8px",
  },

  button: {
    width: "100%",
    padding: "14px",
    marginTop: "20px",
    border: "none",
    borderRadius: "10px",
    background: "linear-gradient(135deg, #43e97b, #38f9d7)",
    color: "#fff",
    fontSize: "18px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease-in-out",
    boxShadow: "0 6px 14px rgba(0,0,0,0.25)",
  },

  infoBox: {
    background: "rgba(255,255,255,0.8)",
    borderRadius: "20px",
    padding: "30px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
    maxWidth: "400px",
    margin: "auto",
    color: "#333",
    animation: "fadeIn 1.2s ease-in-out",
  },

  infoTitle: {
    fontSize: "22px",
    marginBottom: "15px",
    fontWeight: "600",
    color: "#2b2b2b",
  },

  infoList: {
    textAlign: "left",
    lineHeight: "2.8",
    fontSize: "15px",
  },
};

export default AdminChangepassword;
