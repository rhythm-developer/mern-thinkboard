import express from "express";

const app = express();
const PORT = process.env.PORT || 5001;

app.get("/api/notes", (req, res) => {
    res.status(200).json({
        message: "Notes fetched successfully.",
        data: []
    });
});

app.get("/api/notes/:id", (req, res) => {
    res.status(200).json({
        message: "Note fetched successfully.",
        data: []
    });
});

app.post("/api/notes", (req, res) => {
    res.status(201).json({
        message: "Note created successfully.",
        data: []
    });
});

app.put("/api/notes/:id", (req, res) => {
    res.status(200).json({
        message: "Note updated successfully.",
        data: []
    });
});

app.delete("/api/notes/:id", (req, res) => {
    res.status(200).json({
        message: "Notes deleted successfully.",
        data: []
    });
});

app.listen(5001, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});