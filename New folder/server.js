const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// 🔹 MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/portfolioDB")
.then(() => console.log("MongoDB Connected ✅"))
.catch(err => console.log("MongoDB Error:", err));

// 🔹 Schema + Model
const contactSchema = new mongoose.Schema({
    name: String,
    email: String,
    message: String
});

const Contact = mongoose.model("Contact", contactSchema);

// 🔹 Contact Route (FINAL WORKING)


// 🔹 Test Route
app.post("/contact", (req, res) => {
    console.log("Data received:", req.body);

    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.json({ message: "All fields required ❌" });
    }

    res.json({ message: "Message received successfully ✅" });
});

// 🔹 Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});