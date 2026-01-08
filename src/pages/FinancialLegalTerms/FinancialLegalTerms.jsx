import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAgreement } from '../../context/AgreementContext';
import './FinancialLegalTerms.css';

const FinancialLegalTerms = () => {
    const navigate = useNavigate();
    const { formData, updateFormData } = useAgreement();
    
    const [localData, setLocalData] = useState({});

    useEffect(() => {
        setLocalData({
            totalSaleAmount: formData.totalSaleAmount || '',
            advanceAmount: formData.advanceAmount || '',
            paymentMode: formData.paymentMode || '',
            balancePaymentDueDate: formData.balancePaymentDueDate || '',
            possessionDate: formData.possessionDate || '',
            registrationResponsibility: formData.registrationResponsibility || '',
            agreementDate: formData.agreementDate || '',
            jurisdiction: formData.jurisdiction || '',
            terminationClause: formData.terminationClause || '',
            penaltyClause: formData.penaltyClause || '',
            disputeResolutionMethod: formData.disputeResolutionMethod || ''
        });
    }, []);

    const handleChange = (field, value) => {
        setLocalData(prev => ({ ...prev, [field]: value }));
        updateFormData({ [field]: value });
        
        // Auto-calculate balance amount
        if (field === 'totalSaleAmount' || field === 'advanceAmount') {
            const total = field === 'totalSaleAmount' ? parseFloat(value) || 0 : parseFloat(localData.totalSaleAmount) || 0;
            const advance = field === 'advanceAmount' ? parseFloat(value) || 0 : parseFloat(localData.advanceAmount) || 0;
            const balance = total - advance;
            setLocalData(prev => ({ ...prev, balanceAmount: balance > 0 ? balance.toString() : '' }));
            updateFormData({ balanceAmount: balance > 0 ? balance.toString() : '' });
        }
    };

    // Reusable Input Field
    const InputField = ({ label, required, placeholder, type = "text", info, className = "", disabled=false, field }) => (
        <div className={`form-field ${className}`}>
            <label className="field-label">
                {label} {required && <span className="required">*</span>}
                {info && <span className="info-icon">ⓘ</span>}
            </label>
            <input 
                type={type} 
                className="form-input" 
                placeholder={placeholder} 
                disabled={disabled}
                value={field ? (localData[field] || '') : (localData.totalSaleAmount && localData.advanceAmount ? (parseFloat(localData.totalSaleAmount) - parseFloat(localData.advanceAmount)) : '')}
                onChange={(e) => field && handleChange(field, e.target.value)}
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
            {label === "Termination Clause" && <div style={{textAlign:'right', fontSize:'11px', color:'#999', marginTop:'4px'}}>{(localData[field] || '').length} / 500 characters</div>}
        </div>
    );

    // Reusable Select Field
    const SelectField = ({ label, required, options, placeholder, info, className="", field }) => (
        <div className={`form-field ${className}`}>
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

    return (
        <div className="financial-legal-container">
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
                    <span className="step-text" style={{color:'#007bff', fontWeight:'600'}}>Step 4 of 7: Financial & Legal Terms</span>
                    <span className="step-text">Autosaved Draft</span>
                </div>
                <div className="progress-bar">
                    <div className="progress-fill" style={{width: '57%'}}></div>
                </div>
            </div>

            <div className="details-content">
                <h1 className="page-title">Financial & Legal Terms</h1>
                <p style={{color:'#666', fontSize:'14px', marginBottom:'30px'}}>Please provide the financial details and common legal clauses for your agreement. Sections will adapt based on your chosen agreement type.</p>
                
                {/* Selling Agreement Financial Terms */}
                <div style={{border:'1px solid #e0e0e0', borderRadius:'8px', padding:'20px', marginBottom:'30px'}}>
                    <h2 className="section-title" style={{marginTop:'0'}}>Selling Agreement Financial Terms</h2>
                    <div className="form-grid">
                        <InputField label="Total Sale Amount" required placeholder="e.g., 5000000" field="totalSaleAmount" />
                        <InputField label="Advance Amount" required placeholder="e.g., 1000000" field="advanceAmount" />
                    </div>
                    <div className="form-grid">
                         <SelectField label="Payment Mode" required placeholder="Select payment mode" options={['Cheque', 'Bank Transfer', 'Cash', 'Demand Draft']} field="paymentMode" />
                         <InputField label="Balance Amount" disabled placeholder="" />
                    </div>
                    <div className="form-grid">
                        <InputField label="Balance Payment Due Date" required type="date" placeholder="" field="balancePaymentDueDate" />
                        <InputField label="Possession Date" required type="date" placeholder="" field="possessionDate" />
                    </div>
                     <SelectField label="Registration Responsibility" required info placeholder="Select party responsible" options={['Seller', 'Buyer', 'Shared']} className="full-width" field="registrationResponsibility" />
                </div>


                {/* Common Legal Clauses */}
                <div style={{border:'1px solid #e0e0e0', borderRadius:'8px', padding:'20px'}}>
                    <h2 className="section-title" style={{marginTop:'0'}}>Common Legal Clauses</h2>
                     <div className="form-grid">
                        <InputField label="Agreement Date" required type="date" placeholder="" field="agreementDate" />
                        <InputField label="Jurisdiction (City/State)" required placeholder="e.g., Bangalore, Karnataka" field="jurisdiction" />
                    </div>
                    
                    <TextAreaField label="Termination Clause" required info placeholder="Describe the conditions for agreement termination..." className="full-width" field="terminationClause" />

                    <div className="form-grid" style={{marginTop:'20px'}}>
                         <InputField label="Penalty Clause" required info placeholder="e.g., 10% of total amount" field="penaltyClause" />
                         <InputField label="Dispute Resolution Method" required info placeholder="e.g., Arbitration" field="disputeResolutionMethod" />
                    </div>
                </div>

            </div>

            <div className="footer-actions">
                <button className="btn btn-back" onClick={() => navigate(-1)}>Back</button>
                <button className="btn btn-continue active" onClick={() => navigate('/agreement/document-upload')}>Continue</button>
            </div>
        </div>
    );
};

export default FinancialLegalTerms;
