import React, { useState } from 'react';
import axios from 'axios';

const AddStudent = () => {
    const [formData, setFormData] = useState({ studentId: '', name: '', branch: '' });
    const [status, setStatus] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('Submitting...');
        
        // Simulating the post request per the given exercise requirements
        axios.post('https://jsonplaceholder.typicode.com/posts', formData)
            .then(res => {
                console.log("Response:", res.data);
                setStatus('Student added successfully!');
                setFormData({ studentId: '', name: '', branch: '' });
                setTimeout(() => setStatus(null), 3000);
            })
            .catch(err => {
                console.error("Error adding student", err);
                setStatus('Failed to add student.');
                setTimeout(() => setStatus(null), 3000);
            });
    };

    return (
        <div className="form-container glass-effect">
            <h2 className="section-title">Add New Student</h2>
            <form onSubmit={handleSubmit} className="student-form">
                <div className="input-group">
                    <label>Student ID</label>
                    <input 
                      type="text" 
                      name="studentId" 
                      value={formData.studentId} 
                      onChange={handleChange} 
                      required 
                      placeholder="e.g. 1001" 
                    />
                </div>
                <div className="input-group">
                    <label>Name</label>
                    <input 
                      type="text" 
                      name="name" 
                      value={formData.name} 
                      onChange={handleChange} 
                      required 
                      placeholder="Student Name" 
                    />
                </div>
                <div className="input-group">
                    <label>Branch</label>
                    <select name="branch" value={formData.branch} onChange={handleChange} required>
                        <option value="" disabled>Select Branch</option>
                        <option value="CSE">CSE</option>
                        <option value="ECE">ECE</option>
                        <option value="Mechanical">Mechanical</option>
                        <option value="Civil">Civil</option>
                    </select>
                </div>
                <button type="submit" className="btn submit-btn">Add Student</button>
            </form>
            {status && (
                <div className={`status-message ${status.includes('success') ? 'success' : 'error'}`}>
                    {status}
                </div>
            )}
        </div>
    );
};

export default AddStudent;
