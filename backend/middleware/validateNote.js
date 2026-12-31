export const validateNote = (req, res, next) => {
    const { title, content } = req.body;

    if (typeof title != "string" || !title.trim()) {
        return res.status(422).json({
            message: "Title is required."
        });
    }

    if (typeof content != "string" || !content.trim()) {
        return res.status(422).json({
            message: "Content is required."
        });
    }

    next();
}