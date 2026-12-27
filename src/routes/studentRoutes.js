
const express = require("express");

const router = express.Router();

const {
    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    patchStudent,
    deleteStudent
} = require("../controllers/studentController");

// CREATE student
router.post("/", createStudent);

// READ all students
router.get("/", getAllStudents);

// READ student by ID
router.get("/:id", getStudentById);

// UPDATE complete student information
router.put("/:id", updateStudent);

// UPDATE selected student information
router.patch("/:id", patchStudent);

// DELETE student
router.delete("/:id", deleteStudent);

module.exports = router;
