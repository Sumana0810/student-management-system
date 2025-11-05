    import React, { useState, useEffect } from "react";
    import { useParams, useNavigate, Link } from "react-router-dom";
    import API from "../api";
    import "./EditStudent.css";

    const EditStudent = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [student, setStudent] = useState({
        name: "",
        email: "",
        course: "",
        age: "",
    });
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const [errors, setErrors] = useState({});
    const [originalStudent, setOriginalStudent] = useState(null);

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
        "Graphic Design",
        "Data Science",
        "Artificial Intelligence",
        "Cybersecurity",
        "Digital Marketing"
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

    const fetchStudent = async () => {
        try {
        setLoading(true);
        const res = await API.get(`/students/${id}`);
        setStudent(res.data);
        setOriginalStudent(res.data);
        } catch (err) {
        setErrors({ 
            fetch: "Failed to load student data. Please try again." 
        });
        } finally {
        setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudent();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setStudent({ ...student, [name]: value });
        
        // Clear error when user starts typing
        if (errors[name]) {
        setErrors({ ...errors, [name]: "" });
        }
    };

    const handleCourseSelect = (course) => {
        setStudent({ ...student, course });
        if (errors.course) {
        setErrors({ ...errors, course: "" });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
        return;
        }

        setUpdating(true);
        try {
        await API.put(`/students/${id}`, { 
            ...student, 
            age: Number(student.age) 
        });
        navigate("/");
        } catch (err) {
        setErrors({ 
            submit: err.response?.data?.message || "Something went wrong!" 
        });
        } finally {
        setUpdating(false);
        }
    };

    const handleReset = () => {
        if (originalStudent) {
        setStudent(originalStudent);
        setErrors({});
        }
    };

    const hasChanges = () => {
        if (!originalStudent) return false;
        return (
        student.name !== originalStudent.name ||
        student.email !== originalStudent.email ||
        student.course !== originalStudent.course ||
        student.age !== originalStudent.age
        );
    };

    if (loading) {
        return (
        <div className="edit-student-container">
            <div className="loading-container">
            <div className="floating-shapes">
                <div className="shape shape-1"></div>
                <div className="shape shape-2"></div>
                <div className="shape shape-3"></div>
            </div>
            <div className="loading-spinner">
                <div className="spinner"></div>
                <p>Loading student data...</p>
            </div>
            </div>
        </div>
        );
    }

    return (
        <div className="edit-student-container">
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
            <h1 className="form-title">✏️ Edit Student</h1>
            <p className="form-subtitle">
                Update the student information below
            </p>
            </div>
        </div>

        {/* Error Message for Fetch */}
        {errors.fetch && (
            <div className="error-banner">
            <div className="error-content">
                <span className="error-icon">⚠️</span>
                {errors.fetch}
                <button onClick={fetchStudent} className="retry-button">
                Retry
                </button>
            </div>
            </div>
        )}

        {/* Main Form */}
        <div className="form-container">
            <form onSubmit={handleSubmit} className="student-form">
            {/* Change Indicator */}
            {hasChanges() && (
                <div className="change-indicator">
                <span className="change-dot"></span>
                You have unsaved changes
                </div>
            )}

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
                <div className="action-buttons">
                <button
                    type="button"
                    onClick={handleReset}
                    disabled={!hasChanges() || updating}
                    className="reset-button"
                >
                    Reset
                </button>
                <button
                    type="submit"
                    disabled={!hasChanges() || updating}
                    className="submit-button"
                >
                    {updating ? (
                    <>
                        <div className="button-spinner"></div>
                        Updating...
                    </>
                    ) : (
                    <>
                        <span className="button-icon">💾</span>
                        Update Student
                    </>
                    )}
                </button>
                </div>
            </div>
            </form>

            {/* Preview & Info Section */}
            <div className="preview-section">
            <h3 className="preview-title">👀 Student Preview</h3>
            <div className="preview-card">
                <div 
                className="preview-avatar"
                style={{ 
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
                }}
                >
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

            {/* Original Data Comparison */}
            {originalStudent && hasChanges() && (
                <div className="comparison-section">
                <h4>📊 Changes Preview</h4>
                <div className="comparison-list">
                    {student.name !== originalStudent.name && (
                    <div className="comparison-item">
                        <span className="field-name">Name:</span>
                        <span className="old-value">{originalStudent.name}</span>
                        <span className="arrow">→</span>
                        <span className="new-value">{student.name}</span>
                    </div>
                    )}
                    {student.email !== originalStudent.email && (
                    <div className="comparison-item">
                        <span className="field-name">Email:</span>
                        <span className="old-value">{originalStudent.email}</span>
                        <span className="arrow">→</span>
                        <span className="new-value">{student.email}</span>
                    </div>
                    )}
                    {student.course !== originalStudent.course && (
                    <div className="comparison-item">
                        <span className="field-name">Course:</span>
                        <span className="old-value">{originalStudent.course}</span>
                        <span className="arrow">→</span>
                        <span className="new-value">{student.course}</span>
                    </div>
                    )}
                    {student.age !== originalStudent.age && (
                    <div className="comparison-item">
                        <span className="field-name">Age:</span>
                        <span className="old-value">{originalStudent.age}</span>
                        <span className="arrow">→</span>
                        <span className="new-value">{student.age}</span>
                    </div>
                    )}
                </div>
                </div>
            )}
            </div>
        </div>
        </div>
    );
    };

    export default EditStudent;