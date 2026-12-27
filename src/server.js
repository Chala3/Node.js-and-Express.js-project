
const app = require("./app");

const PORT = process.env.PORT || 3000;

// Start the server
app.listen(PORT, () => {
    console.log("=================================");
    console.log(" STUDENT MANAGEMENT REST API");
    console.log("=================================");
    console.log(`Server running on port ${PORT}`);
    console.log(`URL: http://localhost:${PORT}`);
    console.log("Status: Server is running");
    console.log("=================================");
});
