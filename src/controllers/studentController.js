
const students = require("../data/students");

// Validate university student ID
const isValidStudentId = (id) => {
    return /^UGR\/\d{5}\/\d{2}$/i.test(id);
};

// Validate student information
const validateStudent = ({ name, email, department }) => {
    return (
        typeof name === "string" &&
        name.trim() !== "" &&
        typeof email === "string" &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
        typeof department === "string" &&
        department.trim() !== ""
    );
};

// CREATE - Add a new student
const createStudent = (req, res) => {
    const { id, name, email, department } = req.body;

    if (
        typeof id !== "string" ||
        !isValidStudentId(id.trim()) ||
        !validateStudent({ name, email, department })
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid student information or ID format."
        });
    }

    const studentId = id.trim().toUpperCase();

    const existingStudent = students.find(
        student => student.id === studentId
    );

    if (existingStudent) {
        return res.status(409).json({
            success: false,
            message: "Student ID already exists."
        });
    }

    const emailExists = students.some(
        student =>
            student.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (emailExists) {
        return res.status(409).json({
            success: false,
            message: "Email already exists."
        });
    }

    const newStudent = {
        id: studentId,
        name: name.trim(),
        email: email.trim(),
        department: department.trim()
    };

    students.push(newStudent);

    return res.status(201).json({
        success: true,
        message: "Student created successfully.",
        data: newStudent
    });
};

// READ - Get all students
const getAllStudents = (req, res) => {
    return res.status(200).json({
        success: true,
        totalStudents: students.length,
        data: students
    });
};

// READ - Get student by university ID
const getStudentById = (req, res) => {
    const id = req.params.id.toUpperCase();

    if (!isValidStudentId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid student ID format."
        });
    }

    const student = students.find(
        student => student.id === id
    );

    if (!student) {
        return res.status(404).json({
            success: false,
            message: "Student not found."
        });
    }

    return res.status(200).json({
        success: true,
        data: student
    });
};

// UPDATE - Update all student information
const updateStudent = (req, res) => {
    const id = req.params.id.toUpperCase();

    if (!isValidStudentId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid student ID format."
        });
    }

    const studentIndex = students.findIndex(
        student => student.id === id
    );

    if (studentIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Student not found."
        });
    }

    const { name, email, department } = req.body;

    if (!validateStudent({ name, email, department })) {
        return res.status(400).json({
            success: false,
            message: "All student fields are required."
        });
    }

    const emailExists = students.some(
        student =>
            student.email.toLowerCase() === email.trim().toLowerCase() &&
            student.id !== id
    );

    if (emailExists) {
        return res.status(409).json({
            success: false,
            message: "Email already belongs to another student."
        });
    }

    const updatedStudent = {
        id,
        name: name.trim(),
        email: email.trim(),
        department: department.trim()
    };

    students[studentIndex] = updatedStudent;

    return res.status(200).json({
        success: true,
        message: "Student updated successfully.",
        data: updatedStudent
    });
};

// PATCH - Update selected student fields
const patchStudent = (req, res) => {
    const id = req.params.id.toUpperCase();

    if (!isValidStudentId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid student ID format."
        });
    }

    const student = students.find(
        student => student.id === id
    );

    if (!student) {
        return res.status(404).json({
            success: false,
            message: "Student not found."
        });
    }

    const allowedFields = ["name", "email", "department"];
    const updates = req.body;

    if (
        !updates ||
        typeof updates !== "object" ||
        Array.isArray(updates) ||
        Object.keys(updates).length === 0 ||
        Object.keys(updates).some(
            field => !allowedFields.includes(field)
        )
    ) {
        return res.status(400).json({
            success: false,
            message: "Provide valid fields to update."
        });
    }

    const updatedStudent = {
        ...student,
        ...updates
    };

    if (!validateStudent(updatedStudent)) {
        return res.status(400).json({
            success: false,
            message: "Invalid student information."
        });
    }

    const emailExists = students.some(
        item =>
            item.email.toLowerCase() === updatedStudent.email.trim().toLowerCase() &&
            item.id !== id
    );

    if (emailExists) {
        return res.status(409).json({
            success: false,
            message: "Email already belongs to another student."
        });
    }

    student.name = updatedStudent.name.trim();
    student.email = updatedStudent.email.trim();
    student.department = updatedStudent.department.trim();

    return res.status(200).json({
        success: true,
        message: "Student information updated successfully.",
        data: student
    });
};

// DELETE - Delete a student
const deleteStudent = (req, res) => {
    const id = req.params.id.toUpperCase();

    if (!isValidStudentId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid student ID format."
        });
    }

    const studentIndex = students.findIndex(
        student => student.id === id
    );

    if (studentIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Student not found."
        });
    }

    const deletedStudent = students.splice(studentIndex, 1)[0];

    return res.status(200).json({
        success: true,
        message: "Student deleted successfully.",
        data: deletedStudent
    });
};

// Export all controller functions
module.exports = {
    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    patchStudent,
    deleteStudent
};
