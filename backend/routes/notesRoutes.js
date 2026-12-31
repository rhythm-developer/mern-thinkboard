import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
    res.status(200).json({
        message: "Notes fetched successfully.",
        data: []
    });
});

router.get("/:id", (req, res) => {
    res.status(200).json({
        message: "Note fetched successfully.",
        data: {
            id: req.params.id
        }
    });
});

router.post("/", (req, res) => {
    console.log(req.body);
    res.status(201).json({
        message: "Note created successfully.",
        data: {
            title: req.body.title,
            content: req.body.content,
        }
    });
});

router.put("/:id", (req, res) => {
    res.status(200).json({
        message: "Note updated successfully.",
        data: {
            id: req.params.id,
            title: req.body.title,
            content: req.body.content,
        }
    });
});

router.delete("/:id", (req, res) => {
    res.status(200).json({
        message: "Notes deleted successfully.",
        data: {
            id: req.params.id,
        }
    });
});

export default router;