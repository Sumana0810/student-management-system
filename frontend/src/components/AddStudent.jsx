    import React, { useState } from "react";
    import { useNavigate, Link } from "react-router-dom";
    import API from "../api";
    import "./AddStudent.css";

    const AddStudent = () => {
    const navigate = useNavigate();
    const [student, setStudent] = useState({
        name: "",
        email: "",
        course: "",
        age: "",
    });
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const courses = [
        "Computer Science",
        "Electrical Engineering",
        "Mechanical Engineering",
        "Civil Engineering",
        "Business Administration",
        "Medicine",
        "Law",
        "Architecture",
        "Psychology",
        "Graphic Design"
    ];

    const validateForm = () => {
        const newErrors = {};

        if (!student.name.trim()) {
        newErrors.name = "Name is required";
        } else if (student.name.length < 2) {
        newErrors.name = "Name must be at least 2 characters";
        }

        if (!student.email.trim()) {
        newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(student.email)) {
        newErrors.email = "Please enter a valid email address";
        }

        if (!student.course.trim()) {
        newErrors.course = "Course is required";
        }

        if (!student.age) {
        newErrors.age = "Age is required";
        } else if (student.age < 16 || student.age > 100) {
        newErrors.age = "Age must be between 16 and 100";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setStudent({ ...student, [name]: value });
        
        // Clear error when user starts typing
        if (errors[name]) {
        setErrors({ ...errors, [name]: "" });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
        return;
        }

        setLoading(true);
        try {
        await API.post("/students", { 
            ...student, 
            age: Number(student.age) 
        });
        navigate("/");
        } catch (err) {
        setErrors({ 
            submit: err.response?.data?.message || "Something went wrong!" 
        });
        } finally {
        setLoading(false);
        }
    };

    const handleCourseSelect = (course) => {
        setStudent({ ...student, course });
        if (errors.course) {
        setErrors({ ...errors, course: "" });
        }
    };

    return (
        <div className="add-student-container">
        {/* Background Elements */}
        <div className="background-elements">
            <div className="bg-circle bg-circle-1"></div>
            <div className="bg-circle bg-circle-2"></div>
            <div className="bg-shape bg-shape-1"></div>
        </div>

        {/* Header Section */}
        <div className="form-header">
            <Link to="/" className="back-button">
            <span className="back-icon">←</span>
            Back to Students
            </Link>
            <div className="header-content">
            <h1 className="form-title">🎓 Add New Student</h1>
            <p className="form-subtitle">
                Fill in the details to create a new student record
            </p>
            </div>
        </div>

        {/* Main Form */}
        <div className="form-container">
            <form onSubmit={handleSubmit} className="student-form">
            {/* Name Field */}
            <div className="form-group">
                <label htmlFor="name" className="form-label">
                👤 Full Name
                </label>
                <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter student's full name"
                value={student.name}
                onChange={handleChange}
                className={`form-input ${errors.name ? 'error' : ''}`}
                required
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            {/* Email Field */}
            <div className="form-group">
                <label htmlFor="email" className="form-label">
                📧 Email Address
                </label>
                <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter student's email address"
                value={student.email}
                onChange={handleChange}
                className={`form-input ${errors.email ? 'error' : ''}`}
                required
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            {/* Course Field */}
            <div className="form-group">
                <label htmlFor="course" className="form-label">
                📚 Course
                </label>
                <div className="course-select-container">
                <input
                    id="course"
                    name="course"
                    type="text"
                    placeholder="Select or type a course"
                    value={student.course}
                    onChange={handleChange}
                    className={`form-input ${errors.course ? 'error' : ''}`}
                    required
                    list="courses-list"
                />
                <datalist id="courses-list">
                    {courses.map((course, index) => (
                    <option key={index} value={course} />
                    ))}
                </datalist>
                </div>
                
                {/* Course Suggestions */}
                <div className="course-suggestions">
                <div className="suggestions-header">
                    <span>Popular Courses:</span>
                </div>
                <div className="course-tags">
                    {courses.slice(0, 6).map((course, index) => (
                    <button
                        key={index}
                        type="button"
                        className={`course-tag ${student.course === course ? 'active' : ''}`}
                        onClick={() => handleCourseSelect(course)}
                    >
                        {course}
                    </button>
                    ))}
                </div>
                </div>
                {errors.course && <span className="error-message">{errors.course}</span>}
            </div>

            {/* Age Field */}
            <div className="form-group">
                <label htmlFor="age" className="form-label">
                🎂 Age
                </label>
                <div className="age-input-container">
                <input
                    id="age"
                    name="age"
                    type="number"
                    min="16"
                    max="100"
                    placeholder="Enter student's age"
                    value={student.age}
                    onChange={handleChange}
                    className={`form-input ${errors.age ? 'error' : ''}`}
                    required
                />
                <div className="age-indicator">
                    {student.age && (
                    <div className="age-bubble">
                        {student.age} years
                    </div>
                    )}
                </div>
                </div>
                {errors.age && <span className="error-message">{errors.age}</span>}
            </div>

            {/* Submit Error */}
            {errors.submit && (
                <div className="submit-error">
                <span className="error-icon">⚠️</span>
                {errors.submit}
                </div>
            )}

            {/* Form Actions */}
            <div className="form-actions">
                <button
                type="button"
                onClick={() => navigate("/")}
                className="cancel-button"
                >
                Cancel
                </button>
                <button
                type="submit"
                disabled={loading}
                className="submit-button"
                >
                {loading ? (
                    <>
                    <div className="button-spinner"></div>
                    Adding Student...
                    </>
                ) : (
                    <>
                    <span className="button-icon">➕</span>
                    Add Student
                    </>
                )}
                </button>
            </div>
            </form>

            {/* Preview Card */}
            <div className="preview-section">
            <h3 className="preview-title">👀 Student Preview</h3>
            <div className="preview-card">
                <div className="preview-avatar">
                {student.name ? student.name.charAt(0).toUpperCase() : '?'}
                </div>
                <div className="preview-info">
                <h4 className="preview-name">
                    {student.name || "Student Name"}
                </h4>
                <p className="preview-email">
                    {student.email || "email@example.com"}
                </p>
                <div className="preview-details">
                    <span className="preview-course">
                    {student.course || "Course"}
                    </span>
                    <span className="preview-age">
                    {student.age || "Age"} years
                    </span>
                </div>
                </div>
            </div>
            
            {/* Form Tips */}
            <div className="form-tips">
                <h4>💡 Quick Tips</h4>
                <ul>
                <li>Ensure the email is valid and unique</li>
                <li>Double-check the course name for accuracy</li>
                <li>Age must be between 16 and 100 years</li>
                <li>All fields are required</li>
                </ul>
            </div>
            </div>
        </div>
        </div>
    );
    };

    export default AddStudent;