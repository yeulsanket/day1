const express = require("express");
const app = express();
app.use(express.json());

const model = require("./models/notes.model");

app.post("/notes", async (req, res) => {
    const { title, discription,age } = req.body; // Make sure your schema uses 'discription'
  
    const note = await model.create({ title, discription,age });

    // Corrected json() usage
    res.status(201).json({
        message: "Note created successfully",
        note
    });
});

module.exports = app;
