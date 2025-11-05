    import React, { useState, useEffect } from "react";
    import { useNavigate, useParams, Link } from "react-router-dom";
    import API from "../api";
    import "./DeleteStudent.css";

    const DeleteStudent = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [student, setStudent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState("");
    const [deleteMethod, setDeleteMethod] = useState("soft");

    useEffect(() => {
        const fetchStudent = async () => {
        try {
            setLoading(true);
            const res = await API.get(`/students/${id}`);
            setStudent(res.data);
        } catch (err) {
            setError("Failed to load student data. Please try again.");
            console.error("Error fetching student:", err);
        } finally {
            setLoading(false);
        }
        };

        if (id) {
        fetchStudent();
        }
    }, [id]);

    const handleDelete = async () => {
        try {
        setDeleting(true);
        setError("");

        if (deleteMethod === "soft") {
            // Soft delete - mark as inactive
            await API.patch(`/students/${id}`, { status: "inactive" });
        } else {
            // Hard delete - permanently remove
            await API.delete(`/students/${id}`);
        }

        // Show success message before navigating
        setTimeout(() => {
            navigate("/");
        }, 1500);
        } catch (err) {
        setError(err.response?.data?.message || "Failed to delete student. Please try again.");
        setDeleting(false);
        }
    };

    const handleCancel = () => {
        navigate(-1);
    };

    if (loading) {
        return (
        <div className="delete-student-container">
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

    if (error && !student) {
        return (
        <div className="delete-student-container">
            <div className="error-state">
            <div className="error-icon">⚠️</div>
            <h2>Student Not Found</h2>
            <p>{error}</p>
            <div className="error-actions">
                <Link to="/" className="back-home-button">
                ← Back to Students
                </Link>
                <button onClick={() => window.location.reload()} className="retry-button">
                🔄 Retry
                </button>
            </div>
            </div>
        </div>
        );
    }

    return (
        <div className="delete-student-container">
        {/* Background Elements */}
        <div className="background-elements">
            <div className="bg-circle bg-circle-1"></div>
            <div className="bg-circle bg-circle-2"></div>
            <div className="bg-shape bg-shape-1"></div>
        </div>

        {/* Header Section */}
        <div className="header">
            <Link to="/" className="back-button">
            <span className="back-icon">←</span>
            Back to Students
            </Link>
            <div className="header-content">
            <h1 className="title">🗑️ Delete Student</h1>
            <p className="subtitle">
                Manage student deletion with care
            </p>
            </div>
        </div>

        {/* Main Content */}
        <div className="delete-content">
            {student && (
            <>
                {/* Student Preview Card */}
                <div className="student-preview-card">
                <div className="preview-header">
                    <h3>Student to be Deleted</h3>
                    <div className="student-status">
                    <span className="status-badge active">Active</span>
                    </div>
                </div>
                
                <div className="student-info">
                    <div className="avatar-section">
                    <div 
                        className="student-avatar large"
                        style={{ 
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
                        }}
                    >
                        {student.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="avatar-overlay">
                        <span className="delete-overlay-icon">🗑️</span>
                    </div>
                    </div>
                    
                    <div className="student-details">
                    <h4 className="student-name">{student.name}</h4>
                    <p className="student-email">{student.email}</p>
                    
                    <div className="student-meta">
                        <div className="meta-item">
                        <span className="meta-label">Course:</span>
                        <span className="meta-value course">{student.course}</span>
                        </div>
                        <div className="meta-item">
                        <span className="meta-label">Age:</span>
                        <span className="meta-value age">{student.age} years</span>
                        </div>
                        <div className="meta-item">
                        <span className="meta-label">Student ID:</span>
                        <span className="meta-value id">{student._id?.slice(-8) || id.slice(-8)}</span>
                        </div>
                    </div>
                    </div>
                </div>
                </div>

                {/* Deletion Options */}
                <div className="deletion-options">
                <h3>🛡️ Deletion Method</h3>
                
                <div className="option-cards">
                    <div 
                    className={`option-card ${deleteMethod === "soft" ? "selected" : ""}`}
                    onClick={() => setDeleteMethod("soft")}
                    >
                    <div className="option-icon">🔄</div>
                    <div className="option-content">
                        <h4>Soft Delete</h4>
                        <p>Mark student as inactive. Data is preserved but hidden from active lists.</p>
                        <ul className="option-features">
                        <li>✅ Recoverable later</li>
                        <li>✅ Data preserved</li>
                        <li>✅ Safe option</li>
                        </ul>
                    </div>
                    <div className="option-radio">
                        <div className={`radio-dot ${deleteMethod === "soft" ? "active" : ""}`}></div>
                    </div>
                    </div>

                    <div 
                    className={`option-card ${deleteMethod === "hard" ? "selected" : ""}`}
                    onClick={() => setDeleteMethod("hard")}
                    >
                    <div className="option-icon">🔥</div>
                    <div className="option-content">
                        <h4>Hard Delete</h4>
                        <p>Permanently remove student record from the database.</p>
                        <ul className="option-features">
                        <li>❌ Permanent deletion</li>
                        <li>❌ Cannot be recovered</li>
                        <li>❌ Use with caution</li>
                        </ul>
                    </div>
                    <div className="option-radio">
                        <div className={`radio-dot ${deleteMethod === "hard" ? "active" : ""}`}></div>
                    </div>
                    </div>
                </div>
                </div>

                {/* Warning Section */}
                <div className="warning-section">
                <div className="warning-header">
                    <span className="warning-icon">⚠️</span>
                    <h3>Important Notice</h3>
                </div>
                
                {deleteMethod === "soft" ? (
                    <div className="warning-message soft">
                    <p>
                        <strong>{student.name}</strong> will be marked as inactive and moved to archived records. 
                        You can restore this student later if needed.
                    </p>
                    <div className="warning-tips">
                        <span>💡 This is the recommended option for most cases</span>
                    </div>
                    </div>
                ) : (
                    <div className="warning-message hard">
                    <p>
                        <strong>{student.name}</strong> will be <strong>permanently deleted</strong> from the system. 
                        This action <strong>cannot be undone</strong> and all associated data will be lost.
                    </p>
                    <div className="warning-tips">
                        <span>🚨 Please confirm this is absolutely necessary</span>
                    </div>
                    </div>
                )}
                </div>

                {/* Error Display */}
                {error && (
                <div className="error-message">
                    <span className="error-icon">❌</span>
                    {error}
                </div>
                )}

                {/* Action Buttons */}
                <div className="action-buttons">
                <button
                    onClick={handleCancel}
                    disabled={deleting}
                    className="cancel-button"
                >
                    <span className="button-icon">←</span>
                    Cancel
                </button>
                
                <button
                    onClick={handleDelete}
                    disabled={deleting}
                    className={`delete-confirm-button ${deleteMethod}`}
                >
                    {deleting ? (
                    <>
                        <div className="button-spinner"></div>
                        {deleteMethod === "soft" ? "Archiving..." : "Deleting..."}
                    </>
                    ) : (
                    <>
                        <span className="button-icon">
                        {deleteMethod === "soft" ? "📁" : "🔥"}
                        </span>
                        {deleteMethod === "soft" ? "Archive Student" : "Permanently Delete"}
                    </>
                    )}
                </button>
                </div>

                {/* Success Overlay */}
                {deleting && (
                <div className="success-overlay">
                    <div className="success-content">
                    <div className="success-icon">✅</div>
                    <h3>
                        {deleteMethod === "soft" 
                        ? "Student Archived Successfully!" 
                        : "Student Deleted Successfully!"
                        }
                    </h3>
                    <p>Redirecting back to student list...</p>
                    </div>
                </div>
                )}
            </>
            )}
        </div>

        {/* Footer */}
        <div className="footer">
            <p>🔒 Secure Student Management System • {new Date().getFullYear()}</p>
        </div>
        </div>
    );
    };

    export default DeleteStudent;