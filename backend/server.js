import express from "express";
import notes from "./routes/notesRoutes.js";

const app = express();

const PORT = process.env.PORT || 5001;

app.use(express.json());

app.use("/api/notes", notes);

app.listen(5001, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});