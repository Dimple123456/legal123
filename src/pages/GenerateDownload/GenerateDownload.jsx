import React from 'react';
import { useNavigate } from 'react-router-dom';
import './GenerateDownload.css';

const GenerateDownload = () => {
    const navigate = useNavigate();

    return (
        <div className="generate-container">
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
                    <span className="step-text" style={{color:'#007bff', fontWeight:'600'}}>Step 7 of 7: Generate & Download Agreement</span>
                    {/* <span className="step-text">Document Upload</span> */}
                </div>
                <div className="progress-bar">
                    <div className="progress-fill" style={{width: '100%'}}></div>
                </div>
            </div>

            {/* Main Generation Card */}
            <div className="generate-card">
                <h2 className="generate-title">Generate Your Legal Agreement</h2>
                <p className="generate-text">
                    Click the button below to finalize and generate your comprehensive legal agreement document. This process may take a few moments.
                </p>
                <button className="btn-generate-large">Generate Agreement</button>
            </div>

            {/* Legal Notice */}
            <div className="legal-notice-box">
                <div className="legal-notice-title">Important Legal Notice</div>
                <p className="legal-notice-text">
                    This document is generated based on the information provided by you, and serves as a template. It is strongly recommended to consult with a legal professional to review and validate the agreement for your specific jurisdiction and circumstances before execution. LegalDoc Generator is not a law firm and does not provide legal advice.
                </p>
            </div>

            {/* Footer */}
            <div className="footer-actions">
                <button className="btn btn-back" onClick={() => navigate(-1)}>Back</button>
            </div>
        </div>
    );
};

export default GenerateDownload;
