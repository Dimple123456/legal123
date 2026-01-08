import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAgreement } from '../../context/AgreementContext';
import './PropertyDetails.css';

const PropertyDetails = () => {
    const navigate = useNavigate();
    const { formData, updateFormData } = useAgreement();
    
    // Local state
    const [localData, setLocalData] = useState({});
    const [furnishedStatus, setFurnishedStatus] = useState('');

    // Initialize from context
    useEffect(() => {
        setLocalData({
            propertyType: formData.propertyType || 'Residential',
            propertyAddress: formData.propertyAddress || '',
            propertyLandmark: formData.propertyLandmark || '',
            propertyCity: formData.propertyCity || '',
            propertyState: formData.propertyState || '',
            propertyPinCode: formData.propertyPinCode || '',
            totalArea: formData.totalArea || '',
            totalAreaUnit: formData.totalAreaUnit || 'Sq.ft',
            builtUpArea: formData.builtUpArea || '',
            floorNumber: formData.floorNumber || '',
            numberOfRooms: formData.numberOfRooms || '',
            parkingAvailability: formData.parkingAvailability || '',
            eastBoundary: formData.eastBoundary || '',
            westBoundary: formData.westBoundary || '',
            northBoundary: formData.northBoundary || '',
            southBoundary: formData.southBoundary || ''
        });
        setFurnishedStatus(formData.furnishedStatus || '');
    }, []);

    const handleChange = (field, value) => {
        setLocalData(prev => ({ ...prev, [field]: value }));
        updateFormData({ [field]: value });
    };

    const handleFurnishedChange = (status) => {
        const newStatus = furnishedStatus === status ? '' : status;
        setFurnishedStatus(newStatus);
        updateFormData({ furnishedStatus: newStatus });
    };

    // Reusable Input Field
    const InputField = ({ label, required, placeholder, type = "text", info, className = "", field }) => (
        <div className={`form-field ${className}`}>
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

    // Reusable Textarea Field
    const TextAreaField = ({ label, required, placeholder, info, className = "", field }) => (
        <div className={`form-field ${className}`}>
            <label className="field-label">
                {label} {required && <span className="required">*</span>}
                {info && <span className="info-icon">ⓘ</span>}
            </label>
            <textarea 
                className="form-input" 
                placeholder={placeholder}
                value={localData[field] || ''}
                onChange={(e) => handleChange(field, e.target.value)}
            ></textarea>
        </div>
    );

    return (
        <div className="property-details-container">
            {/* Header with existing styles mostly */}
             <div className="agreement-header" style={{marginBottom: '20px'}}>
                <img src="/logo.png" alt="Logo" className="header-logo" />
                <div className="user-avatar-container">
                    <img src="https://fl-agora-prod.s3.amazonaws.com/avatar_placeholders/avatar_1.jpg" alt="User" className="user-avatar" />
                    <span className="status-dot"></span>
                </div>
            </div>

            <div className="step-indicator">
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end'}}>
                    <span className="step-text" style={{color:'#007bff', fontWeight:'600'}}>Step 3</span>
                    <span className="step-text" style={{fontWeight:'600'}}>Property Details</span>
                    <span className="step-text">3 of 7</span>
                </div>
                <div className="progress-bar">
                    <div className="progress-fill" style={{width: '42%'}}></div>
                </div>
            </div>

            <div className="details-content">
                <h1 className="page-title">Property Details</h1>
                <p style={{color:'#666', fontSize:'14px', marginBottom:'20px'}}>Provide comprehensive information about the property involved in the agreement.</p>
                
                {/* General Property Information */}
                <h2 className="section-title" style={{marginTop:'0'}}>General Property Information</h2>
                <div className="form-grid">
                    <div className="form-field" style={{background:'#fafafa', padding:'10px', borderRadius:'6px', border:'1px solid #eee'}}>
                        <label className="field-label" style={{marginBottom:'5px'}}>Property Type <span className="required">*</span> <span className="info-icon">ⓘ</span></label>
                        <div style={{fontWeight:'600'}}>Residential</div>
                        <div style={{fontSize:'12px', color:'#666'}}>For living purposes (e.g., house, apartment).</div>
                    </div>
                     <div className="form-field" style={{padding:'10px', borderRadius:'6px', border:'1px solid #eee'}}>
                        <label className="field-label" style={{marginBottom:'5px'}}>Commercial</label>
                        <div style={{fontSize:'12px', color:'#666'}}>For business operations (e.g., office, shop).</div>
                    </div>
                     <div className="form-field" style={{padding:'10px', borderRadius:'6px', border:'1px solid #eee'}}>
                        <label className="field-label" style={{marginBottom:'5px'}}>Plot/Land</label>
                        <div style={{fontSize:'12px', color:'#666'}}>Undeveloped land parcel or plot.</div>
                    </div>
                </div>

                <div className="form-grid">
                    <TextAreaField label="Full Property Address" required info placeholder="Enter the complete address including street, locality, and district." className="full-width" field="propertyAddress" />
                     <InputField label="Landmark" info placeholder="e.g., Near City Hospital" className="full-width" field="propertyLandmark" />
                </div>
                 <div className="form-grid">
                    <InputField label="City" required placeholder="e.g., Bangalore" field="propertyCity" />
                    <InputField label="State" required placeholder="e.g., Karnataka" field="propertyState" />
                    <InputField label="PIN Code" required placeholder="e.g., 560001" field="propertyPinCode" />
                 </div>


                {/* Detailed Property Features */}
                <h2 className="section-title">Detailed Property Features</h2>
                <div className="form-grid">
                    <div className="form-field">
                        <label className="field-label">Total Area <span className="required">*</span> <span className="info-icon">ⓘ</span></label>
                        <div style={{display:'flex'}}>
                             <input 
                                type="text" 
                                className="form-input" 
                                placeholder="e.g., 1200" 
                                style={{borderTopRightRadius:0, borderBottomRightRadius:0, width:'70%'}}
                                value={localData.totalArea || ''}
                                onChange={(e) => handleChange('totalArea', e.target.value)}
                             />
                             <select 
                                className="form-select" 
                                style={{borderTopLeftRadius:0, borderBottomLeftRadius:0, width:'30%', borderLeft:'none'}}
                                value={localData.totalAreaUnit || 'Sq.ft'}
                                onChange={(e) => handleChange('totalAreaUnit', e.target.value)}
                             >
                                <option>Sq.ft</option>
                                <option>Sq.m</option>
                             </select>
                        </div>
                    </div>
                    <InputField label="Built-up Area" required info placeholder="e.g., 900" field="builtUpArea" />
                </div>
                <div className="form-grid">
                    <InputField label="Floor Number" required info placeholder="e.g., 2" field="floorNumber" />
                    <InputField label="Number of Rooms" required info placeholder="e.g., 3" field="numberOfRooms" />
                </div>

                <div className="form-field" style={{marginTop:'15px'}}>
                    <label className="field-label">Parking Availability <span className="required">*</span> <span className="info-icon">ⓘ</span></label>
                    <div className="form-grid" style={{gridTemplateColumns: '1fr 1fr', gap:'20px'}}>
                        <div 
                            style={{
                                border: localData.parkingAvailability === 'Yes' ? '2px solid #007bff' : '1px solid #ddd', 
                                padding:'10px', 
                                borderRadius:'6px',
                                cursor: 'pointer',
                                background: localData.parkingAvailability === 'Yes' ? '#f0f7ff' : 'white'
                            }}
                            onClick={() => handleChange('parkingAvailability', 'Yes')}
                        >
                            Yes
                        </div>
                        <div 
                            style={{
                                border: localData.parkingAvailability === 'No' ? '2px solid #007bff' : '1px solid #ddd', 
                                padding:'10px', 
                                borderRadius:'6px',
                                cursor: 'pointer',
                                background: localData.parkingAvailability === 'No' ? '#f0f7ff' : 'white'
                            }}
                            onClick={() => handleChange('parkingAvailability', 'No')}
                        >
                            No
                        </div>
                    </div>
                </div>

                <div className="form-field full-width" style={{marginTop:'15px'}}>
                    <label className="field-label">Furnished Status <span className="required">*</span> <span className="info-icon">ⓘ</span></label>
                    <div className="form-grid" style={{gap:'20px'}}>
                        {['Furnished', 'Semi-Furnished', 'Unfurnished'].map((status) => (
                            <div 
                                key={status}
                                className={`selection-box ${furnishedStatus === status ? 'selected' : ''}`}
                                onClick={() => handleFurnishedChange(status)}
                            >
                                {status}
                                {furnishedStatus === status && <span className="tick-icon">✔</span>}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Property Boundaries */}
                <h2 className="section-title">Property Boundaries</h2>
                <div className="form-grid" style={{gridTemplateColumns:'1fr 1fr'}}>
                    <TextAreaField label="East Boundary" required info placeholder="Describe the property/land/road on the East side." field="eastBoundary" />
                    <TextAreaField label="West Boundary" required info placeholder="Describe the property/land/road on the West side." field="westBoundary" />
                    <TextAreaField label="North Boundary" required info placeholder="Describe the property/land/road on the North side." field="northBoundary" />
                    <TextAreaField label="South Boundary" required info placeholder="Describe the property/land/road on the South side." field="southBoundary" />
                </div>

                <div className="checkbox-field">
                    <input type="checkbox" id="confirm" className="checkbox-input" />
                    <label htmlFor="confirm" className="checkbox-label">I confirm the property details are accurate.</label>
                </div>

            </div>

            <div className="footer-actions">
                <button className="btn btn-back" onClick={() => navigate(-1)}>Back</button>
                <button className="btn btn-continue active" onClick={() => navigate('/agreement/financial-legal-terms')}>Continue</button>
            </div>
        </div>
    );
};

export default PropertyDetails;
