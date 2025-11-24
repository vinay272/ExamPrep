import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { FaEdit, FaTrash } from "react-icons/fa";

const Examinee = () => {
  const [data, setData] = useState([]);
  const [form, setForm] = useState({
    name: '',
    email: '',
    number: '',
    address: '',
    college: '',
    qualification: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [editFormVisible, setEditFormVisible] = useState(false);

  useEffect(() => {
    handlefetch();
  }, []);

  const handlefetch = async () => {
    const res = await axios.get('http://localhost:5000/api/examinee');
    setData(res.data);
  };

  const handleDelete = async (id) => {
    const res = await axios.delete(`http://localhost:5000/api/examinee/${id}`);
    if (res) {
      alert("Deleted Successfully");
    } else {
      alert("Try Again Later");
    }
    handlefetch();
  };

  const handleEdit = (item) => {
    setForm({
      name: item.name,
      email: item.email,
      college: item.college,
      course: item.course,
      branch: item.branch,
      phone: item.phone,
    });
    setEditingId(item._id);
    setEditFormVisible(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!editingId) return;
    try {
      await axios.put(`http://localhost:5000/api/examinee/${editingId}`, form);
      alert('Examinee Updated Successfully');
      setForm({
        name: '',
        email: '',
        college: '',
        course: '',
        branch: '',
        phone: ''
      });
      setEditingId(null);
      setEditFormVisible(false);
      handlefetch();
    } catch (error) {
      console.error("Error updating examinee:", error);
      alert("Error updating examinee");
    }
  };

  return (
    <div className="container-fluid p-3" style={{ background: "linear-gradient(135deg, #ece9e6, #ffffff)", borderRadius:"16px" }}>
      {editFormVisible && (
        <div className="card shadow-lg border-0 mb-3" style={{ borderRadius: "16px", background: "rgba(255,255,255,0.85)", backdropFilter: "blur(10px)" }}>
          <div className="card-body">
            <h3 className="fw-bold mb-3" style={{ color: "#6f42c1" }}>✏️ Edit Examinee</h3>
            <form onSubmit={handleSubmit}>
              <div className="row mb-2">
                <div className="col-sm-4">
                  <input className="form-control shadow-sm rounded-pill" name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
                </div>
                <div className="col-sm-4">
                  <input className="form-control shadow-sm rounded-pill" name="email" value={form.email} onChange={handleChange} placeholder="Email" required />
                </div>
                <div className="col-sm-4">
                  <input className="form-control shadow-sm rounded-pill" name="college" value={form.college} onChange={handleChange} placeholder="College" />
                </div>
              </div>
              <div className="row mb-3">
                <div className="col-sm-4">
                  <input className="form-control shadow-sm rounded-pill" name="course" value={form.course} onChange={handleChange} placeholder="Course" />
                </div>
                <div className="col-sm-4">
                  <input className="form-control shadow-sm rounded-pill" name="branch" value={form.branch} onChange={handleChange} placeholder="Branch" />
                </div>
                <div className="col-sm-4">
                  <input className="form-control shadow-sm rounded-pill" name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" required />
                </div>
              </div>
              <button type="submit" className="btn text-white me-2"
                style={{ background: "linear-gradient(45deg,#6f42c1,#9d50bb)", borderRadius: "25px", padding: "6px 20px",  }}>Update</button>
              <button type="button" className="btn text-white"
                onClick={() => setEditFormVisible(false)}
                style={{ background: "linear-gradient(45deg,#e52d27,#b31217)", borderRadius: "25px", padding: "6px 20px" }}>Cancel</button>
            </form>
          </div>
        </div>
      )}

      <div className="card shadow-lg border-0" style={{ borderRadius: "16px" }}>
        <div className="card-body">
          <h3 className="fw-bold mb-3" style={{ color: "#6f42c1" }}>📋 Examinee Details</h3>
          <table className="table table-hover text-center align-middle">
            <thead style={{ background: "linear-gradient(45deg,#6f42c1,#9d50bb)", color: "white" }}>
              <tr>
                <th>S.No.</th>
                <th>Name</th>
                <th>Email</th>
                <th>College</th>
                <th>Course</th>
                <th>Branch</th>
                <th>Phone</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, i) => (
                <tr key={item._id}>
                  <td>{i + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>{item.college}</td>
                  <td>{item.course}</td>
                  <td>{item.branch}</td>
                  <td>{item.phone}</td>
                  <td>
                    <div style={{ display: "flex", justifyContent: "center", gap: "4px" }}>
                      <button className="btn text-white"
                        style={{ background: "linear-gradient(45deg,#11998e,#38ef7d)", borderRadius: "20px", padding: "15px 12px", display: "inline-flex", alignItems: "center", gap: "6px" }}
                        onClick={() => handleEdit(item)}>
                        <FaEdit /> 
                      </button>
                      <button className="btn text-white"
                        style={{ background: "linear-gradient(45deg,#ff416c,#ff4b2b)", borderRadius: "20px", padding: "15px 12px", display: "inline-flex", alignItems: "center", gap: "6px" }}
                        onClick={() => handleDelete(item._id)}>
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Examinee;
