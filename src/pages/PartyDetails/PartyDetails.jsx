import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAgreement } from '../../context/AgreementContext';
import './PartyDetails.css';

const PartyDetails = () => {
    const navigate = useNavigate();
    const { formData, updateFormData } = useAgreement();
    
    // Local state for form fields
    const [localData, setLocalData] = useState({});

    // Initialize local state from context on mount
    useEffect(() => {
        setLocalData({
            sellerFullName: formData.sellerFullName || '',
            sellerFatherName: formData.sellerFatherName || '',
            sellerAge: formData.sellerAge || '',
            sellerMobile: formData.sellerMobile || '',
            sellerEmail: formData.sellerEmail || '',
            sellerAddress: formData.sellerAddress || '',
            sellerCity: formData.sellerCity || '',
            sellerState: formData.sellerState || '',
            sellerPinCode: formData.sellerPinCode || '',
            sellerIdType: formData.sellerIdType || '',
            sellerIdNumber: formData.sellerIdNumber || '',
            buyerFullName: formData.buyerFullName || '',
            buyerFatherName: formData.buyerFatherName || '',
            buyerAge: formData.buyerAge || '',
            buyerMobile: formData.buyerMobile || '',
            buyerEmail: formData.buyerEmail || '',
            buyerAddress: formData.buyerAddress || '',
            buyerCity: formData.buyerCity || '',
            buyerState: formData.buyerState || '',
            buyerPinCode: formData.buyerPinCode || '',
            buyerIdType: formData.buyerIdType || '',
            buyerIdNumber: formData.buyerIdNumber || ''
        });
    }, []);

    // Handle input changes
    const handleChange = (field, value) => {
        setLocalData(prev => ({ ...prev, [field]: value }));
        // Update context immediately
        updateFormData({ [field]: value });
    };

    // Handle file uploads
    const handleFileUpload = (fileKey, file) => {
        updateFormData({ [fileKey]: file });
    };

    // Reusable Input Field
    const InputField = ({ label, required, placeholder, type = "text", info, field }) => (
        <div className="form-field">
            <label className="field-label">
                {label} {required && <span className="required">*</span>}
                {info && <span className="info-icon">ⓘ</span>}
            </label>
            <input 
                type={type} 
                className="form-input" 
                placeholder={placeholder}
                value={localData[field] || ''}
                onChange={(e) => handleChange(field, e.target.value)}
            />
        </div>
    );

    // Reusable Select Field
    const SelectField = ({ label, required, options, placeholder, info, field }) => (
        <div className="form-field">
             <label className="field-label">
                {label} {required && <span className="required">*</span>}
                {info && <span className="info-icon">ⓘ</span>}
            </label>
            <select 
                className="form-select"
                value={localData[field] || ''}
                onChange={(e) => handleChange(field, e.target.value)}
            >
                <option value="">{placeholder}</option>
                {options.map((opt, idx) => (
                    <option key={idx} value={opt}>{opt}</option>
                ))}
            </select>
        </div>
    );

    // File Upload Field
    const FileUploadField = ({ label, required, info, fileKey }) => {
        const fileInputRef = useRef(null);
        const currentFile = formData[fileKey];

        const handleFileChange = (e) => {
            const file = e.target.files?.[0];
            if (file) {
                handleFileUpload(fileKey, file);
            }
        };

        const handleBoxClick = () => {
            fileInputRef.current?.click();
        };

        const handleRemoveFile = (e) => {
            e.stopPropagation();
            handleFileUpload(fileKey, null);
        };

        return (
            <div className="form-field">
                <label className="field-label">
                    {label} {required && <span className="required">*</span>}
                    {info && <span className="info-icon">ⓘ</span>}
                </label>
                <div className="file-upload-box" onClick={handleBoxClick}>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,image/jpeg,image/png"
                        onChange={handleFileChange}
                        style={{ display: 'none' }}
                    />
                    <div className="upload-icon-large">↑</div>
                    <span className="upload-text">Drag & drop or click to upload</span>
                    <span className="upload-hint">(JPG, PNG, PDF)</span>
                </div>
                
                {/* Display selected file */}
                {currentFile && (
                    <div className="selected-file-info">
                        <span className="file-name">📄 {currentFile.name}</span>
                        <span className="file-size">({(currentFile.size / 1024).toFixed(2)} KB)</span>
                        <button 
                            className="remove-file-btn"
                            onClick={handleRemoveFile}
                        >
                            ✕
                        </button>
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="party-details-container">
            {/* Header / Progress - Reused or simplified here */}
             <div className="agreement-header" style={{marginBottom: '20px'}}>
                <img src="/logo.png" alt="Logo" className="header-logo" />
                <div className="user-avatar-container">
                    <img src="https://fl-agora-prod.s3.amazonaws.com/avatar_placeholders/avatar_1.jpg" alt="User" className="user-avatar" />
                    <span className="status-dot"></span>
                </div>
            </div>

            <div className="step-indicator">
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end'}}>
                    <span className="step-text" style={{color:'#007bff', fontWeight:'600'}}>Step 2</span>
                    <span className="step-text" style={{fontWeight:'600'}}>Party Details</span>
                    <span className="step-text">2 of 7</span>
                </div>
                <div className="progress-bar">
                    <div className="progress-fill" style={{width: '28%'}}></div>
                </div>
            </div>

            <div className="details-content">
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: '10px'}}>
                    <h1 className="page-title">Party Details</h1>
                    <span className="saving-indicator">Saving...</span>
                </div>

                {/* Seller Section */}
                <h2 className="section-title">Seller Details</h2>
                <div className="form-grid">
                    <InputField label="Full Legal Name" required info placeholder="Johnathan P. Smith" field="sellerFullName" />
                    <InputField label="Father's/Husband's Name" required placeholder="Robert A. Smith" field="sellerFatherName" />
                    <InputField label="Age" required placeholder="45" field="sellerAge" />

                    <InputField label="Mobile Number" required placeholder="1234567890" field="sellerMobile" />
                    <InputField label="Email Address" required placeholder="john.smith@example.com" field="sellerEmail" />
                    <InputField label="Full Residential Address" required placeholder="123 Maple Street" field="sellerAddress" />

                    <InputField label="City" required placeholder="Springfield" field="sellerCity" />
                    <InputField label="State" required placeholder="IL" field="sellerState" />
                    <InputField label="PIN Code" required placeholder="62701" field="sellerPinCode" />

                    <SelectField label="ID Type" required info placeholder="Aadhaar Card" options={['Aadhaar Card', 'PAN Card', 'Passport']} field="sellerIdType" />
                    <InputField label="ID Number" required placeholder="1234 5678 9012" field="sellerIdNumber" />
                    <FileUploadField label="Upload ID Proof" required info fileKey="sellerIdProof" />
                </div>

                <hr style={{margin: '30px 0', border: 'none', borderTop: '1px solid #eee'}} />

                {/* Buyer Section */}
                <h2 className="section-title">Buyer Details</h2>
                <div className="form-grid">
                    <InputField label="Full Legal Name" required info placeholder="Emily R. Davis" field="buyerFullName" />
                    <InputField label="Father's/Husband's Name" required placeholder="William B. Davis" field="buyerFatherName" />
                    <InputField label="Age" required placeholder="30" field="buyerAge" />

                    <InputField label="Mobile Number" required placeholder="0987654321" field="buyerMobile" />
                    <InputField label="Email Address" required placeholder="emily.davis@example.com" field="buyerEmail" />
                    <InputField label="Full Residential Address" required placeholder="456 Oak Avenue" field="buyerAddress" />

                    <InputField label="City" required placeholder="Springfield" field="buyerCity" />
                    <InputField label="State" required placeholder="IL" field="buyerState" />
                    <InputField label="PIN Code" required placeholder="62704" field="buyerPinCode" />

                    <SelectField label="ID Type" required info placeholder="PAN Card" options={['Aadhaar Card', 'PAN Card', 'Passport']} field="buyerIdType" />
                    <InputField label="ID Number" required placeholder="ABCDE1234F" field="buyerIdNumber" />
                    <FileUploadField label="Upload ID Proof" required info fileKey="buyerIdProof" />
                </div>
            </div>

            <div className="footer-actions">
                <button className="btn btn-back" onClick={() => navigate(-1)}>Back</button>
                <button className="btn btn-continue active" onClick={() => navigate('/agreement/property-details')}>Continue</button>
            </div>
        </div>
    );
};

export default PartyDetails;
