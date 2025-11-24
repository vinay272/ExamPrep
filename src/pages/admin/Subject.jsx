import axios from "axios";
import React, { useState, useEffect } from "react";

export default function SubjectPage() {
  const [form, setForm] = useState({
    name: "",
    description: "",
  });

  const [data, setData] = useState([]);
  const [edit, setEdit] = useState(false);
  const [id, setId] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (edit) {
        await axios.put(`http://localhost:5000/api/subject/${id}`, form);
        alert("Updated Successfully");
      } else {
        await axios.post("http://localhost:5000/api/subject", form);
        alert("Added Successfully");
      }
      setForm({ name: "", description: "" });
      setEdit(false);
      handleFetch();
    } catch (er) {
      alert("Subject not added");
      console.log(er);
    }
  };

  const handleFetch = async () => {
    const res = await axios.get("http://localhost:5000/api/subject");
    setData(res.data);
  };

  useEffect(() => {
    handleFetch();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/subject/${id}`);
      alert("Subject Deleted Successfully");
      handleFetch();
    } catch (er) {
      alert("Sorry Try Again Later");
      console.log(er);
    }
  };

  const handleEdit = (item) => {
    setForm({
      name: item.name,
      description: item.description,
    });
    setEdit(true);
    setId(item._id);
  };

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>📘 Manage Subjects</h2>

      {/* Form Card */}
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>{edit ? "✏️ Edit Subject" : "➕ Add New Subject"}</h3>
        <form method="post" onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Enter Subject Name"
            style={styles.input}
            name="name"
            value={form.name}
            onChange={handleChange}
          />
          <input
            type="text"
            placeholder="Subject Description"
            style={styles.input}
            name="description"
            value={form.description}
            onChange={handleChange}
          />
          <button type="submit" style={styles.submitBtn}>
            {edit ? "Update ✅" : "Submit 🚀"}
          </button>
        </form>
      </div>

      {/* Table Card */}
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>📂 Subjects List</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>S.No</th>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Description</th>
              <th style={styles.th}>Action</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan="4" style={styles.emptyMsg}>
                  🚨 No Subjects Found! Please Add One.
                </td>
              </tr>
            ) : (
              data.map((item, i) => (
                <tr key={item._id} style={i % 2 === 0 ? styles.evenRow : styles.oddRow}>
                  <td style={styles.td}>{i + 1}</td>
                  <td style={styles.td}>{item.name}</td>
                  <td style={styles.td}>{item.description}</td>
                  <td style={styles.td}>
                    <button
                      style={styles.editBtn}
                      onClick={() => handleEdit(item)}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      style={styles.deleteBtn}
                      onClick={() => handleDelete(item._id)}
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  page: {
    borderRadius:"16px",
    minHeight: "100vh",
    padding: "20px",
    fontFamily: "'Segoe UI', sans-serif",
    background: "linear-gradient(135deg, #dfe9f3 0%, #ffffff 100%)",
  },
  heading: {
    color: "#4f46e5",
    fontWeight: "700",
    fontSize: "28px",
    marginBottom: "20px",
    textAlign: "center",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "20px",
    marginBottom: "25px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  cardTitle: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#4338ca",
    marginBottom: "15px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "15px",
    outline: "none",
    transition: "0.3s",
  },
  submitBtn: {
    background: "linear-gradient(90deg, #4f46e5, #6366f1)",
    color: "#fff",
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "15px",
    transition: "0.3s",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "15px",
  },
  th: {
    border: "1px solid #e5e7eb",
    padding: "10px",
    background: "#f9fafb",
    fontWeight: "600",
    color: "#374151",
    textAlign: "center",
  },
  td: {
    border: "1px solid #e5e7eb",
    padding: "10px",
    color: "#111827",
    textAlign: "center",
  },
  evenRow: { background: "#f3f4f6" },
  oddRow: { background: "#ffffff" },
  editBtn: {
    background: "linear-gradient(90deg, #34d399, #059669)",
    color: "#fff",
    padding: "6px 12px",
    marginRight: "8px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
  },
  deleteBtn: {
    background: "linear-gradient(90deg, #ef4444, #b91c1c)",
    color: "#fff",
    padding: "6px 12px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
  },
  emptyMsg: {
    padding: "15px",
    textAlign: "center",
    color: "#9ca3af",
    fontSize: "15px",
  },
};
