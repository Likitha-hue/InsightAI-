import React, { useState } from 'react';
import axios from 'axios';
import './FileUpload.css';

function FileUpload({ onClose }) {
    const [file, setFile] = useState(null);
    const [tableName, setTableName] = useState('custom_data');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [success, setSuccess] = useState(false);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile && selectedFile.type === 'text/csv') {
            setFile(selectedFile);
            setMessage('');
        } else {
            setFile(null);
            setMessage('Please select a valid CSV file');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) {
            setMessage('Please select a file');
            return;
        }

        setLoading(true);
        const formData = new FormData();
        formData.append('file', file);
        formData.append('tableName', tableName);

        try {
            const response = await axios.post('/api/upload/csv', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            setSuccess(true);
            setMessage(`✅ Successfully uploaded! Table '${response.data.tableName}' with ${response.data.rowCount} rows`);
            setFile(null);
            setTableName('custom_data');

            setTimeout(() => {
                onClose();
            }, 2000);
        } catch (error) {
            setSuccess(false);
            setMessage(`❌ Error: ${error.response?.data?.error || error.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="upload-overlay" onClick={onClose}>
            <div className="upload-modal" onClick={(e) => e.stopPropagation()}>
                <div className="upload-header">
                    <h2>📁 Upload CSV Data</h2>
                    <button className="close-btn" onClick={onClose}>✕</button>
                </div>

                <div className="upload-content">
                    <p>Import your own CSV file to query with natural language</p>

                    <form onSubmit={handleSubmit} className="upload-form">
                        <div className="form-group">
                            <label htmlFor="file-input">Select CSV File</label>
                            <div className="file-input-wrapper">
                                <input
                                    type="file"
                                    id="file-input"
                                    accept=".csv"
                                    onChange={handleFileChange}
                                    disabled={loading}
                                />
                                <span className="file-label">
                                    {file ? `✓ ${file.name}` : 'Choose CSV file...'}
                                </span>
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="table-name">Table Name</label>
                            <input
                                type="text"
                                id="table-name"
                                value={tableName}
                                onChange={(e) => setTableName(e.target.value.replace(/[^a-zA-Z0-9_]/g, '_'))}
                                placeholder="Table name"
                                disabled={loading}
                            />
                        </div>

                        {message && (
                            <div className={`message ${success ? 'success' : 'error'}`}>
                                {message}
                            </div>
                        )}

                        <button type="submit" disabled={!file || loading} className="submit-btn">
                            {loading ? '⏳ Uploading...' : '🚀 Upload'}
                        </button>
                    </form>

                    <div className="upload-info">
                        <h3>Requirements:</h3>
                        <ul>
                            <li>CSV file format (.csv)</li>
                            <li>First row should contain column headers</li>
                            <li>Maximum file size: 50MB</li>
                            <li>Table name must be alphanumeric</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default FileUpload;
