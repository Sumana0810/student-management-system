    const express = require("express");
    const router = express.Router();
    const Student = require("../models/Student");

    // GET all students
    router.get("/", async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
    });

    // GET student by ID
    router.get("/:id", async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) return res.status(404).json({ message: "Student not found" });
        res.json(student);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
    });

    // CREATE student
    router.post("/", async (req, res) => {
    const { name, email, course, age } = req.body;
    if (!name || !email || !course || !age) {
        return res.status(400).json({ message: "All fields are required" });
    }
    try {
        const student = new Student({ name, email, course, age });
        const newStudent = await student.save();
        res.status(201).json(newStudent);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
    });

    // UPDATE student
    router.put("/:id", async (req, res) => {
    const { name, email, course, age } = req.body;
    if (!name || !email || !course || !age) {
        return res.status(400).json({ message: "All fields are required" });
    }
    try {
        const updatedStudent = await Student.findByIdAndUpdate(
        req.params.id,
        { name, email, course, age },
        { new: true }
        );
        if (!updatedStudent) return res.status(404).json({ message: "Student not found" });
        res.json(updatedStudent);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
    });

    // DELETE student
    router.delete("/:id", async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.json({ message: "Student deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
    });

    module.exports = router;
