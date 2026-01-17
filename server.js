const Student = require("./models/Student");
const mongoose = require("mongoose");
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Serve static files (CSS, JS)
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.post("/admission", async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();

    console.log("Student saved to DB");

    res.send("Admission saved successfully!");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error saving admission");
  }
});


// Route: Login Page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "login.html"));
});

// Route: Admission Form
app.get("/admission", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "admission.html"));
});

app.get("/dashboard", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "dashboard.html"));
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

mongoose.connect(
  "mongodb+srv://admin:Kishan1234@cluster0.g5lvr5l.mongodb.net/?appName=Cluster0"
)
.then(() => console.log("MongoDB connected"))
.catch(err => console.error(err));

app.get("/students", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});
