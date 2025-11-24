import React, { useEffect , useState} from "react";


export default function DashboardHome() {
    const [data,setData] = useState([]);
    const handlefetch = async()=>{
        const res = await axios.get('http://localhost:5000/api/dashboard/') 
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
       <h3 style={styles.cardTitle}>Total Exams</h3>
          <p style={styles.cardValue}>{data.totalExaminees}</p>
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Passed</h3>
          <p style={styles.cardValue}>8</p>
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Failed</h3>
          <p style={styles.cardValue}>4</p>
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Messages</h3>
          <p style={styles.cardValue}>3 New</p>
        </div>
      </div>

      {/* Content Area */}
      <div style={styles.contentCard}>
        <h3>Dashboard Content</h3>
        <p>
          Details Section
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    padding: "30px",
    fontFamily: "Arial, sans-serif",
    //background: "rgba(255, 255, 255, 0.15)", // glass effect
    //backdropFilter: "blur(15px)",
    //background:"white",
    //background: "linear-gradient(135deg, #6a11cb, #2575fc)", // gradient background
    color: "#fff",
  },
  cardContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "20px",
    marginBottom: "20px",
  },
  card: {
    borderRadius: "16px",
    padding: "20px",
    textAlign: "center",
    background: "rgba(79, 29, 179, 0.73)",
    backdropFilter: "blur(12px)",
    boxShadow: "0 6px 18px rgba(0,0,0,0.2)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
  cardTitle: {
    fontSize: "18px",
    marginBottom: "10px",
  },
  cardValue: {
    fontSize: "24px",
    fontWeight: "bold",
  },
  contentCard: {
    padding: "25px",
    borderRadius: "16px",
    background: "rgba(79, 29, 179, 0.73)",
    backdropFilter: "blur(15px)",
    boxShadow: "0 6px 18px rgba(0,0,0,0.2)",
  },
};
