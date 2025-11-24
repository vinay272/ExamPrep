import axios from "axios";
import React, { useEffect , useState} from "react";


export default function AdminDashboardHome() {
    const [data,setData] = useState([]);
    const handlefetch = async()=>{
        const res = await axios.get('http://localhost:5000/api/admindashboard/') 
        setData(res.data);
    }
    useEffect(()=>{
        handlefetch()
    })
    
  return (
    <div style={styles.container}>
      {/* Cards Section */}
      <div style={styles.cardContainer}>
        <div style={styles.card}>
          <div style={styles.icon}>👤</div>
       <h3 style={styles.cardTitle}>Total Examinee</h3>
          <p style={styles.cardValue}>{data.totalExaminees}</p>
        </div>

        <div style={styles.card}>
          <div style={styles.icon}>📄</div>
          <h3 style={styles.cardTitle}> Total Question</h3>
          <p style={styles.cardValue}>{data.totalQuestions}</p>
        </div>

        <div style={styles.card}>
          <div style={styles.icon}>📝</div>
          <h3 style={styles.cardTitle}>Total Exams </h3>
          <p style={styles.cardValue}>{data.totalExams}</p>
        </div>

        <div style={styles.card}>
          <div style={styles.icon}>📘</div>
          <h3 style={styles.cardTitle}>Total Subjects</h3>
          <p style={styles.cardValue}>{data.totalSubject}</p>
        </div>
      </div>

      {/* Content Area */}
      {/* <div style={styles.contentCard}>
        <h3 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "10px", textAlign:"center"}}>Dashboard Content</h3>
        <p style={{ fontSize: "20px", lineHeight: "1.6", color: "#e5e5e5" }}>
          {data.totalMessage}
        </p>
      </div> */}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    padding: "30px",
    fontFamily: "Arial, sans-serif",
    //background:"url(https://t4.ftcdn.net/jpg/05/34/82/29/360_F_534822913_Zz0re8h7K3AykBSUKCYHRpMOlQcMrupo.jpg)",
    backdropFilter: "blur(12px)",
    color: "#fff",
    borderRadius:"20px"
  },
  cardContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(1, 1fr)",
    gap: "25px",
    marginBottom: "20px",
    
  },
  card: {
    borderRadius: "20px",
    padding: "25px",
    textAlign: "center",
    background: "rgba(79, 29, 179, 0.73)",
   // backdropFilter: "blur(12px)",
    boxShadow: "0 6px 18px rgba(0,0,0,0.2)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    cursor:"pointer"
  },
  icon: {
    fontSize: "35px",
    marginBottom: "12px",
  },
  cardTitle: {
    fontSize: "18px",
    marginBottom: "10px",
    fontWeight:"600"
  },
  cardValue: {
    fontSize: "26px",
    fontWeight: "bold",
    color: "#facc15",
  },
  contentCard: {
    padding: "30px",
    borderRadius: "20px",
    background: "rgba(91, 45, 183, 0.73)",
    backdropFilter: "blur(15px)",
    boxShadow: "0 6px 18px rgba(0,0,0,0.2)",
  },
};
