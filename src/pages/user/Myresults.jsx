import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Myresults = () => {
    const [data, setData] = useState([])
    const userId = localStorage.getItem('userId')
    const handlefetch = async () => {
        const res = await axios.get(`http://localhost:5000/api/exams/examinee-Myresults/${userId}`);
        console.log(res)
        setData(Array.isArray(res.data.message) ? res.data.message : [res.data.message]);

    }
    useEffect(() => {
        handlefetch()
    }, [])
    // console.log(data);
   
    const handlePrint = (item) => {
    const printWindow = window.open('', '', 'width=900,height=750');
    printWindow.document.write(`
      <html>
        <head>
          <title>Exam Report</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            h2 { color: #6f42c1; }
            table { border-collapse: collapse; width: 100%; margin-top: 20px; }
            td, th { border: 1px solid #6f42c1; padding: 8px; text-align: left; }
            th { background-color: #f3e8ff; }
          </style>
        </head>
        <body>
          <h2>Exam Report - ${item.examId?.title}</h2>
          <table>
            <tr><th>Examinee Name</th><td>${item.examineeId?.name || item.examineeId}</td></tr>
            <tr><th>Email</th><td>${item.examineeEmail}</td></tr>
            <tr><th>Total Marks</th><td>${item.totalMarks}</td></tr>
            <tr><th>Passing Marks</th><td>${item.passingMarks}</td></tr>
            <tr><th>Score</th><td>${item.score}</td></tr>
            <tr><th>Status</th><td>${item.status}</td></tr>
            <tr><th>Date of Exam</th><td>${item.attemptedAt}</td></tr>
          </table>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

    return (
        <div>
            <div className="row mt-1">
          <div className="col-sm-12">
            <div className="card mx-auto mt-2 "  style={{
                border: "1px solid #6f42c1",
                width: "a100%",
              }}>
              <div className="card-body">
                <div className="container p-0">
                  <h3 className="fw-bold" style={{ color: "#6f42c1" }}> My Results 📊</h3>
                 <table  className="table table-bordered text-center">
                <thead  className="table-secondary">
                    <tr>
                        <td>S.N</td>
                        <td>Exam name</td>
                        <td>Your Name</td>
                        <td>Total Marks</td>
                        <td>Score</td>
                        <td>Passing Marks</td>
                        <td>Status</td>
                        <td>Date</td>
                        <td>Action</td>
                    </tr>
                </thead>
                <tbody>

                    {data.map((item, i) => (
                        <tr key={item._id}>
                            <td>{i + 1}</td>
                            <td>{item.examId?.title}</td>
                            <td>{item.examineeId?.name || item.examineeId}</td>

                            <td>{item.totalMarks}</td>
                            <td>{item.score}</td>
                            <td>{item.passingMarks}</td>
                            <td>{item.status}</td>
                            <td>{new Date(item.attemptedAt).toLocaleString()}</td>
                            <td>
                                 <button className="btn btn-sm btn-primary" onClick={()=>{handlePrint(item)}}>Print</button>
                            </td>
                        </tr>
                    ))}


                </tbody>
                </table>
                </div>
              </div>
            </div>
          </div>
        </div>
           
        </div>
    )
}

export default Myresults