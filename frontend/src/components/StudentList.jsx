    import React, { useState, useEffect } from "react";
    import { Link } from "react-router-dom";
    import API from "../api";
    import "./StudentList.css";

    const StudentList = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchTerm, setSearchTerm] = useState("");

    const fetchStudents = async () => {
        try {
        setLoading(true);
        setError("");
        const res = await API.get("/students");
        setStudents(res.data);
        } catch (err) {
        setError("Failed to fetch students. Please try again.");
        console.error("Error fetching students:", err);
        } finally {
        setLoading(false);
        }
    };

    const filteredStudents = students.filter(student =>
        student.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.course?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getRandomColor = (index) => {
        const colors = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)'
        ];
        return colors[index % colors.length];
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    if (loading) {
        return (
        <div className="container">
            <div className="loading-container">
            <div className="floating-shapes">
                <div className="shape shape-1"></div>
                <div className="shape shape-2"></div>
                <div className="shape shape-3"></div>
            </div>
            <div className="loading-spinner">
                <div className="spinner"></div>
                <p>Loading students...</p>
            </div>
            </div>
        </div>
        );
    }

    return (
        <div className="container">
        {/* Animated Background Elements */}
        <div className="background-elements">
            <div className="bg-circle bg-circle-1"></div>
            <div className="bg-circle bg-circle-2"></div>
            <div className="bg-circle bg-circle-3"></div>
            <div className="bg-shape bg-shape-1"></div>
            <div className="bg-shape bg-shape-2"></div>
        </div>

        {/* Header Section */}
        <div className="header">
            <div className="header-content">
            <div className="title-container">
                <h1 className="title">🎓 Student Management</h1>
                <div className="title-underline"></div>
            </div>
            </div>
            <Link to="/add" className="add-button">
            <span className="button-icon">+</span>
            Add New Student
            </Link>
        </div>

        {/* Stats Cards */}
        <div className="stats-container">
            <div className="stat-card stat-card-1">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
                <h3>{students.length}</h3>
                <p>Total Students</p>
            </div>
            </div>
            <div className="stat-card stat-card-2">
            <div className="stat-icon">📚</div>
            <div className="stat-content">
                <h3>{new Set(students.map(s => s.course)).size}</h3>
                <p>Courses</p>
            </div>
            </div>
            <div className="stat-card stat-card-3">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
                <h3>{Math.round(students.reduce((acc, s) => acc + (s.age || 0), 0) / students.length) || 0}</h3>
                <p>Average Age</p>
            </div>
            </div>
        </div>

        {/* Search and Filter Section */}
        <div className="search-section">
            <div className="search-container">
            <div className="search-icon">🔍</div>
            <input
                type="text"
                placeholder="Search students by name, email, or course..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
            />
            {searchTerm && (
                <button 
                onClick={() => setSearchTerm("")}
                className="clear-search"
                >
                ✕
                </button>
            )}
            </div>
        </div>

        {/* Error Message */}
        {error && (
            <div className="error-message">
            <span className="error-icon">⚠️</span>
            {error}
            <button className="retry-button" onClick={fetchStudents}>
                Retry
            </button>
            </div>
        )}

        {/* Students Table */}
        {filteredStudents.length > 0 ? (
            <div className="table-container">
            <div className="table-header">
                <h2>🎯 Student Records ({filteredStudents.length})</h2>
                <div className="table-actions">
                <button className="export-button">
                    📥 Export
                </button>
                </div>
            </div>
            <div className="table-wrapper">
                <table className="students-table">
                <thead>
                    <tr>
                    <th className="col-student">Student</th>
                    <th className="col-email">Email</th>
                    <th className="col-course">Course</th>
                    <th className="col-age">Age</th>
                    <th className="col-actions">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredStudents.map((student, index) => (
                    <tr key={student._id} className="student-row">
                        <td className="student-name">
                        <div 
                            className="avatar"
                            style={{ background: getRandomColor(index) }}
                        >
                            {student.name?.charAt(0).toUpperCase() || '?'}
                        </div>
                        <div className="student-info">
                            <div className="name">{student.name || 'Unknown'}</div>
                            <div className="id">ID: {student._id?.slice(-6) || 'N/A'}</div>
                        </div>
                        </td>
                        <td className="student-email">
                        <div className="email-container">
                            <span className="email-icon">📧</span>
                            <span className="email-text">{student.email || 'No email'}</span>
                        </div>
                        </td>
                        <td className="student-course">
                        <span 
                            className="course-badge"
                            style={{ background: getRandomColor(index) }}
                        >
                            {student.course || 'Not specified'}
                        </span>
                        </td>
                        <td className="student-age">
                        <div className="age-bubble">{student.age || 'N/A'}</div>
                        </td>
                        <td className="actions">
                        <Link 
                            to={`/edit/${student._id}`} 
                            className="edit-button"
                        >
                            <span className="button-icon">✏️</span>
                            Edit
                        </Link>
                        <Link 
                            to={`/delete/${student._id}`} 
                            className="delete-button"
                        >
                            <span className="button-icon">🗑️</span>
                            Delete
                        </Link>
                        </td>
                    </tr>
                    ))}
                </tbody>
                </table>
            </div>
            </div>
        ) : (
            !error && (
            <div className="empty-state">
                <div className="empty-icon">👨‍🎓</div>
                <h3>No Students Found</h3>
                <p>{searchTerm ? "Try adjusting your search terms" : "Get started by adding your first student record"}</p>
                <Link to="/add" className="add-button primary"> 
                Add Your First Student
                </Link>
            </div>
            )
        )}

        {/* Footer */}
        <div className="footer">
            <p>✨ Student Management System • {new Date().getFullYear()}</p>
        </div>
        </div>
    );
    };

    export default StudentList;