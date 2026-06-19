const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
const PORT = 5001;

app.use(cors());
app.use(express.json());

const FILE_PATH = "./feedbacks.json";

function readFeedbacks() {
  const data = fs.readFileSync(FILE_PATH, "utf-8");
  return JSON.parse(data);
}

function saveFeedbacks(feedbacks) {
  fs.writeFileSync(FILE_PATH, JSON.stringify(feedbacks, null, 2));
}

app.get("/", (req, res) => {
  res.send("Feedback backend is running");
});

app.get("/feedbacks", (req, res) => {
  const feedbacks = readFeedbacks();
  res.json(feedbacks);
});

app.post("/feedbacks", (req, res) => {
  const feedbacks = readFeedbacks();

  const newFeedback = {
    id: Date.now(),
    name: req.body.name,
    rating: req.body.rating,
    message: req.body.message,
  };

  feedbacks.push(newFeedback);
  saveFeedbacks(feedbacks);

  res.json(newFeedback);
});

app.delete("/feedbacks/:id", (req, res) => {
  const feedbacks = readFeedbacks();
  const id = Number(req.params.id);

  const updatedFeedbacks = feedbacks.filter((feedback) => feedback.id !== id);

  saveFeedbacks(updatedFeedbacks);

  res.json({ message: "Feedback deleted" });
});
app.put("/feedbacks/:id", (req, res) => {
  const feedbacks = readFeedbacks();
  const id = Number(req.params.id);

  const updatedFeedbacks = feedbacks.map((feedback) => {
    if (feedback.id === id) {
      return {
        ...feedback,
        name: req.body.name,
        rating: req.body.rating,
        message: req.body.message,
      };
    }

    return feedback;
  });

  saveFeedbacks(updatedFeedbacks);

  const updatedFeedback = updatedFeedbacks.find(
    (feedback) => feedback.id === id
  );

  res.json(updatedFeedback);
});
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});