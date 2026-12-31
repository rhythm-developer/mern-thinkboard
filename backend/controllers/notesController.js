export const getNotes = (req, res) => {
    return res.status(200).json({
        message: "Notes fetched successfully.",
        data: []
    });
};

export const getNote = (req, res) => {
    return res.status(200).json({
        message: "Note fetched successfully.",
        data: {
            id: req.params.id
        }
    });
};

export const createNote = (req, res) => {
    const { title, content } = req.body;

    return res.status(201).json({
        message: "Note created successfully.",
        data: {
            title,
            content
        }
    });
};

export const updateNote = (req, res) => {
    return res.status(200).json({
        message: "Note updated successfully.",
        data: {
            id: req.params.id,
            title: req.body.title,
            content: req.body.content,
        }
    });
};

export const deleteNote = (req, res) => {
    return res.status(200).json({
        message: "Note deleted successfully.",
        data: {
            id: req.params.id,
        }
    });
};