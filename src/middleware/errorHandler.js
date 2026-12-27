
const errorHandler = (err, req, res, next) => {

    console.error("Error:", err.message);

    // Handle invalid JSON
    if (err instanceof SyntaxError && err.status === 400) {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON format."
        });
    }

    // Handle unexpected server errors
    return res.status(500).json({
        success: false,
        message: "Internal server error."
    });
};

module.exports = errorHandler;
