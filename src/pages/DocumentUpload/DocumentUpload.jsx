import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAgreement } from '../../context/AgreementContext';
import './DocumentUpload.css';

const DocumentUpload = () => {
    const navigate = useNavigate();
    const { formData, updateFormData } = useAgreement();
    
    // State to track uploaded files for each section
    const [uploadedFiles, setUploadedFiles] = useState({
        propertyPhotos: formData.propertyPhotos || [],
        ownershipProof: formData.ownershipProof || null,
        taxReceipt: formData.taxReceipt || null,
        previousAgreement: formData.previousAgreement || null
    });

    // Reusable Upload Box Component
    const UploadBox = ({ label, required, description, limitText, fileKey, multiple = false, accept }) => {
        const fileInputRef = useRef(null);

        const handleFileChange = (e) => {
            const files = e.target.files;
            if (files && files.length > 0) {
                if (multiple) {
                    // For multiple files, add to existing array
                    const newFiles = [...uploadedFiles[fileKey], ...Array.from(files)];
                    setUploadedFiles(prev => ({
                        ...prev,
                        [fileKey]: newFiles
                    }));
                    updateFormData({ [fileKey]: newFiles });
                } else {
                    // For single file, replace
                    setUploadedFiles(prev => ({
                        ...prev,
                        [fileKey]: files[0]
                    }));
                    updateFormData({ [fileKey]: files[0] });
                }
            }
        };

        const handleBoxClick = () => {
            fileInputRef.current?.click();
        };

        const handleRemoveFile = (index) => {
            if (multiple) {
                const newFiles = uploadedFiles[fileKey].filter((_, i) => i !== index);
                setUploadedFiles(prev => ({
                    ...prev,
                    [fileKey]: newFiles
                }));
                updateFormData({ [fileKey]: newFiles });
            } else {
                setUploadedFiles(prev => ({
                    ...prev,
                    [fileKey]: null
                }));
                updateFormData({ [fileKey]: null });
            }
        };

        const currentFiles = multiple ? uploadedFiles[fileKey] : (uploadedFiles[fileKey] ? [uploadedFiles[fileKey]] : []);

        return (
            <div className="upload-section">
                <label className="upload-label">
                    {label} {required && <span className="required">*</span>}
                </label>
                <p className="upload-description">{description}</p>
                <div className="upload-box" onClick={handleBoxClick}>
                    <input
                        ref={fileInputRef}
                        type="file"
                        multiple={multiple}
                        accept={accept}
                        onChange={handleFileChange}
                        style={{ display: 'none' }}
                    />
                    <div className="upload-icon">☁️</div>
                    <div className="upload-text">Drag & drop files here or click to browse</div>
                    <div className="upload-limit">{limitText}</div>
                </div>
                
                {/* Display selected files */}
                {currentFiles.length > 0 && (
                    <div className="selected-files">
                        {currentFiles.map((file, index) => (
                            <div key={index} className="file-item">
                                <span className="file-name">📄 {file.name}</span>
                                <span className="file-size">({(file.size / 1024).toFixed(2)} KB)</span>
                                <button 
                                    className="remove-file-btn"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleRemoveFile(index);
                                    }}
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="document-upload-container">
            {/* Header */}
             <div className="agreement-header" style={{marginBottom: '20px'}}>
                <img src="/logo.png" alt="Logo" className="header-logo" />
                <div className="user-avatar-container">
                    <img src="https://fl-agora-prod.s3.amazonaws.com/avatar_placeholders/avatar_1.jpg" alt="User" className="user-avatar" />
                    <span className="status-dot"></span>
                </div>
            </div>

            <div className="step-indicator">
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end'}}>
                    <span className="step-text" style={{color:'#007bff', fontWeight:'600'}}>Step 5 of 7</span>
                    {/* <span className="step-text">Document Upload</span> */}
                </div>
                <div className="progress-bar">
                    <div className="progress-fill" style={{width: '71%'}}></div>
                </div>
            </div>

            <div className="details-content">
                <h1 className="page-title">Document Upload</h1>
                <p style={{color:'#666', fontSize:'14px', marginBottom:'30px'}}>Please upload the required and optional supporting documents for your agreement.</p>
                
                <UploadBox 
                    label="Property Photos" 
                    description="Upload multiple images of the property. (JPG, PNG, up to 5MB each)"
                    limitText="Multiple files allowed. Max 5MB. Allowed types: jpg, png."
                    fileKey="propertyPhotos"
                    multiple={true}
                    accept="image/jpeg,image/png"
                />

                <UploadBox 
                    label="Ownership Proof" 
                    required 
                    description="Upload the legal document proving property ownership. (PDF, JPG, PNG, up to 10MB)"
                    limitText="Single file allowed. Max 10MB. Allowed types: pdf, jpg, png."
                    fileKey="ownershipProof"
                    accept=".pdf,image/jpeg,image/png"
                />

                <UploadBox 
                    label="Tax Receipt" 
                    description="Upload the latest property tax receipt. (Optional, PDF, JPG, PNG, up to 5MB)"
                    limitText="Single file allowed. Max 5MB. Allowed types: pdf, jpg, png."
                    fileKey="taxReceipt"
                    accept=".pdf,image/jpeg,image/png"
                />

                <UploadBox 
                    label="Previous Agreement" 
                    description="Upload any previous agreements related to the property. (Optional, PDF, DOCX, up to 10MB)"
                    limitText="Single file allowed. Max 10MB. Allowed types: pdf, docx."
                    fileKey="previousAgreement"
                    accept=".pdf,.docx"
                />

                <div style={{marginTop:'30px', fontSize:'12px', color:'#999', fontStyle:'italic'}}>
                    Autosave enabled
                </div>

            </div>

            <div className="footer-actions">
                <button className="btn btn-back" onClick={() => navigate(-1)}>Back</button>
                <button className="btn btn-continue active" onClick={() => navigate('/agreement/review-confirmation')}>Continue</button>
            </div>
        </div>
    );
};

export default DocumentUpload;
