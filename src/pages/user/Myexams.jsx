import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router";

export default function Myexams() {
  
    const [data , setData] = useState([]);
    const handlefetch = async()=>{
       
        const res = await axios.get('http://localhost:5000/api/exams/exams')
        setData(res.data)
       
    }
    useEffect(()=>{
        handlefetch();
    },[])
    console.log(data)


  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.title}>My Exams 📝</div>
        {/* <button
          style={styles.addButton}
          onMouseOver={(e) =>
            (e.target.style.backgroundColor = "#3b8e40ff")
          }
          onMouseOut={(e) =>
            (e.target.style.backgroundColor = "#4CAF50")
          }
        >
          + Add Examinee
        </button> */}
      </div>

      {/* Table */}
      <table style={styles.table}>
        <thead className="table-secondary">
          <tr>
            <th style={styles.th}>S.N</th>
            <th style={styles.th}>Exam Name</th>
            <th style={styles.th}>Date</th>
            <th style={styles.th}>Duration</th>
            <th style={styles.th}>Action</th>
            
          </tr>
        </thead>
        <tbody>
        
           {data.map((data, index) => (
              <tr
                key={index}
                style={{ cursor: "pointer" }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor = "#e0dadaff")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor = "white")
                }
              >
                <td style={styles.td}>{index + 1}</td>
                <td style={styles.td}>{data.title}</td>
                <td style={styles.td}>{data.date}</td>
                <td style={styles.td}>{data.duration}</td>
                <td>
                    <Link className="btn btn-primary" to={`/userdash/getexams/`+data._id}>Start</Link>
                </td>
              </tr>
            ))}
         
        </tbody>
      </table>
    </div>
  );
}
const styles = {
    container: {
      padding: "20px",
      fontFamily: "Arial, sans-serif",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "20px",
    },
    title: {
      fontSize: "22px",
      fontWeight: "bold",
    },
    addButton: {
      backgroundColor: "#4CAF50",
      justifyContent:"center",
      color: "white",
      border: "none",
      padding: "10px 16px",
      borderRadius: "5px",
      cursor: "pointer",
      fontSize: "14px",
      
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      backgroundColor: "white",
      borderRadius:"5px",
      boxShadow: "1px 2px 5px rgba(125, 105, 105, 1)",
    },
    th: {
      backgroundColor:" #e0d9d9ff",
      color: "black",
      padding: "12px",
      border: "1px solid black",
      textAlign: "left",
      fontSize: "14px",
    },
    td: {
      color:"black",
      padding: "10px",
      border: "1px solid black",
      fontSize: "14px",
    },
    
  };
