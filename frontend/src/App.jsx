import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [form, setForm] = useState({
    name: "",
    rating: "5",
    message: "",
  });

  const API_URL = "http://localhost:5001/feedbacks";

  async function getFeedbacks() {
    const response = await fetch(API_URL);
    const data = await response.json();
    setFeedbacks(data);
  }

  useEffect(() => {
    getFeedbacks();
  }, []);

  function updateForm(field, value) {
    setForm({
      ...form,
      [field]: value,
    });
  }

  async function addFeedback(e) {
    e.preventDefault();

    const newFeedback = {
      name: form.name,
      rating: form.rating,
      message: form.message,
    };

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newFeedback),
    });

    const savedFeedback = await response.json();

    setFeedbacks([...feedbacks, savedFeedback]);

    setForm({
      name: "",
      rating: "5",
      message: "",
    });
  }

  async function deleteFeedback(id) {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    setFeedbacks(feedbacks.filter((feedback) => feedback.id !== id));
  }

  return (
    <div className="app">
      <h1>Customer Feedback App</h1>
      <p className="subtitle">Learn React frontend + Express backend</p>

      <form className="card form" onSubmit={addFeedback}>
        <input
          type="text"
          placeholder="Customer name"
          value={form.name}
          onChange={(e) => updateForm("name", e.target.value)}
          required
        />

        <select
          value={form.rating}
          onChange={(e) => updateForm("rating", e.target.value)}
        >
          <option value="5">5 Stars</option>
          <option value="4">4 Stars</option>
          <option value="3">3 Stars</option>
          <option value="2">2 Stars</option>
          <option value="1">1 Star</option>
        </select>

        <textarea
          placeholder="Write feedback..."
          value={form.message}
          onChange={(e) => updateForm("message", e.target.value)}
          required
        />

        <button type="submit">Add Feedback</button>
      </form>

      <div className="feedback-list">
        {feedbacks.length === 0 ? (
          <p>No feedback yet.</p>
        ) : (
          feedbacks.map((feedback) => (
            <div className="card feedback" key={feedback.id}>
              <div>
                <h3>{feedback.name}</h3>
                <p className="rating">{"⭐".repeat(Number(feedback.rating))}</p>
                <p>{feedback.message}</p>
              </div>

              <button
                className="delete-btn"
                onClick={() => deleteFeedback(feedback.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;