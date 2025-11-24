import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Question = () => {
  const [formData, setFormdata] = useState({
    question: "",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    correctAnswer: "",
    subject: "",
  });

  const [questions, setQuestions] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [id, setId] = useState({ id: '' });
  const [editform, setEditForm] = useState(false);
  const [data, setData] = useState([]);

  const handleChange = (e) => {
    setFormdata({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editform) {
        const res = await axios.put(`http://localhost:5000/api/question/${id.id}`, formData);
        if (res) {
          alert('✅ Question updated successfully');
        }
      } else {
        const res = await axios.post('http://localhost:5000/api/question', formData);
        if (res) {
          alert('✅ Question added successfully');
        }
      }

      setFormdata({
        question: "",
        optionA: "",
        optionB: "",
        optionC: "",
        optionD: "",
        correctAnswer: "",
        subject: "",
      });
      setEditForm(false);
      setId({ id: '' });
      handlefetch();
    } catch (err) {
      console.log(err);
      alert("⚠️ Sorry, try again later");
    }
  };

  const handlefetch = async () => {
    const res = await axios.get('http://localhost:5000/api/question');
    setData(res.data.data);

    const res1 = await axios.get('http://localhost:5000/api/subject');
    setSubjects(res1.data);
  };

  useEffect(() => {
    handlefetch();
  }, []);

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:5000/api/question/${id}`);
      if (res) {
        alert("🗑️ Deleted Successfully");
        handlefetch();
      }
    } catch (err) {
      alert("⚠️ Try Again Later");
    }
  };

  const handleEdit = (q) => {
    setFormdata({
      question: q.question,
      optionA: q.optionA,
      optionB: q.optionB,
      optionC: q.optionC,
      optionD: q.optionD,
      correctAnswer: q.correctAnswer
    });
    setId({ id: q._id });
    setEditForm(true);
  };

  return (
    <div className="container-fluid p-3" style={{ background: "#f9f9fc", minHeight: "100vh",borderRadius:"16px" }}>
      <div className="row">
        <div className="col-sm-12">
          <div
            className="card shadow-lg"
            style={{
              border: "none",
              borderRadius: "16px",
              minHeight: "220px",
              width: "100%",
            }}
          >
            <form onSubmit={handleSubmit} className="p-3">
              <div className="row mb-2">
                <div className="col-sm-12">
                  <h3 className="fw-bold text-dark">
                    ✍️ {editform ? 'Edit Question' : 'Add Question'}
                  </h3>
                  <hr />
                </div>
              </div>

              <div className="row">
                <div className="col-sm-12">
                  <label className="fw-bold">📝 Question</label>
                  <textarea
                    name="question"
                    value={formData.question}
                    onChange={handleChange}
                    required
                    className="form-control rounded-3 shadow-sm"
                    placeholder="Enter your question here..."
                  ></textarea>
                </div>
              </div>

              <div className="row mt-2">
                <div className="col-sm-6">
                  <input
                    type="text"
                    name="optionA"
                    placeholder="a.) Option 1"
                    className="form-control shadow-sm"
                    value={formData.optionA}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-sm-6">
                  <input
                    type="text"
                    name="optionB"
                    placeholder="b.) Option 2"
                    className="form-control shadow-sm"
                    value={formData.optionB}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="row mt-2">
                <div className="col-sm-6">
                  <input
                    type="text"
                    name="optionC"
                    placeholder="c.) Option 3"
                    className="form-control shadow-sm"
                    value={formData.optionC}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-sm-6">
                  <input
                    type="text"
                    name="optionD"
                    placeholder="d.) Option 4"
                    className="form-control shadow-sm"
                    value={formData.optionD}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="row mt-2">
                <div className="col-sm-6">
                  <input
                    name="correctAnswer"
                    className="form-control shadow-sm"
                    placeholder="✅ Correct Option"
                    value={formData.correctAnswer}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-sm-6">
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="form-select shadow-sm"
                    required
                  >
                    <option value="">📚 Select Subject</option>
                    {subjects.map((sub) => (
                      <option key={sub._id} value={sub._id}>
                        {sub.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="btn mt-3 w-100"
                style={{
                  background: "#6f42c1",
                  color: "white",
                  fontWeight: "bold",
                  borderRadius: "8px",
                }}
              >
                {editform ? "✏️ Update Question" : "➕ Add Question"}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Question List */}
      <div
        className="card mx-auto mt-3 shadow-lg"
        style={{
          border: "none",
          borderRadius: "16px",
          width: "100%",
        }}
      >
        <div className="card-body">
          <h3 className="fw-bold text-dark">📋 Question List</h3>
          <hr />
          <table className="table table-hover table-bordered text-center align-middle  ">
            <thead style={{ background: "#6f42c1", color: "white" }}>
              <tr>
                <th>S.No</th>
                <th> Question</th>
                <th> Subject</th>
                <th> Option 1</th>
                <th> Option 2</th>
                <th> Option 3</th>
                <th> Option 4</th>
                <th> Correct</th>
                <th> Action</th>
              </tr>
            </thead>
            <tbody>
              {data.map((q, index) => (
                <tr key={q._id}>
                  <td>{index + 1}</td>
                  <td className="text-start">{q.question}</td>
                  <td>{q.subject?.name}</td>
                  <td>{q.optionA}</td>
                  <td>{q.optionB}</td>
                  <td>{q.optionC}</td>
                  <td>{q.optionD}</td>
                  <td className="fw-bold text-success">{q.correctAnswer}</td>
                  <td>
                    <div style={{display:"flex",gap:"5px"}}>
                    <button
                      className="me-2 px-4 "
                      style={{
                        background:"linear-gradient(90deg, #34d399, #059669)",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer",
                      }}
                      onClick={() => handleEdit(q)}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      className="px-3 "
                      style={{
                        background:"linear-gradient(90deg, #ef4444, #b91c1c)",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer",
                      }}
                      onClick={() => handleDelete(q._id)}
                    >
                      🗑️ Delete
                    </button>
                    </div>
                  </td>
                </tr>
              ))}
              {data.length === 0 && (
                <tr>
                  <td colSpan="9" className="text-muted">
                    🚫 No questions found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Question;
