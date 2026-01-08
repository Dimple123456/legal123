import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAgreement } from '../../context/AgreementContext';
import './ReviewConfirmation.css';

const ReviewConfirmation = () => {
    const navigate = useNavigate();
    const { formData } = useAgreement();

    // State to manage expanded sections
    const [expandedSections, setExpandedSections] = useState({
        agreement: true,
        party: true,
        property: true,
        financial: false,
        documents: false
    });

    const toggleSection = (section) => {
        setExpandedSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    };

    // Helper Component for Visual Progress Icons
    const ProgressStep = ({ icon, label, status }) => (
        <div className="progress-step">
            <div className={`progress-icon-circle ${status}`}>
                {icon}
            </div>
            <span>{label}</span>
        </div>
    );

    // Helper Component for Review Section
    const ReviewSection = ({ id, icon, title, isOpen, toggle, children }) => (
        <div className={`review-section ${isOpen ? 'expanded' : ''}`}>
            <div className="section-header" onClick={toggle}>
                <div className="section-title-row">
                    <span className="section-icon">{icon}</span>
                    <span>{title}</span>
                </div>
                <div className="section-actions">
                    <span className="edit-btn">Edit</span>
                    <span className="expand-icon">▼</span>
                </div>
            </div>
            <div className="section-content">
                {children}
            </div>
        </div>
    );

    // Helper for Data Item
    const DataItem = ({ label, value, isMissing }) => (
        <div className="data-item">
            <span className="data-label">{label}</span>
            <span className={`data-value ${isMissing ? 'missing' : ''}`}>
                {isMissing ? (
                    <><span style={{color:'red'}}>🚫</span> Missing</>
                ) : value}
            </span>
        </div>
    );

    // Format currency
    const formatCurrency = (amount) => {
        if (!amount) return '';
        return `₹ ${parseFloat(amount).toLocaleString('en-IN')}`;
    };

    return (
        <div className="review-container">
            {/* Top Progress Tracker */}
            <div className="progress-icons">
                 <ProgressStep icon="✔" label="Agreement Type" status="completed" />
                 <ProgressStep icon="✔" label="Party Details" status="completed" />
                 <ProgressStep icon="✔" label="Property Details" status="completed" />
                 <ProgressStep icon="✔" label="Financial & Legal" status="completed" />
                 <ProgressStep icon="✔" label="Document Upload" status="completed" />
                 <ProgressStep icon="🔍" label="Review & Confirm" status="active" />
                 <ProgressStep icon="⬇️" label="Generate & Download" status="pending" />
            </div>

            <div className="review-header">
                <h1 className="page-title">Step 6: Review & Confirmation</h1>
                <p className="page-subtitle">Please review all the details you've entered across the previous steps. Ensure everything is accurate and legally valid before proceeding.</p>
            </div>

            {/* Agreement Type Section */}
            <ReviewSection 
                id="agreement" 
                icon="📄" 
                title="Agreement Type" 
                isOpen={expandedSections.agreement} 
                toggle={() => toggleSection('agreement')}
            >
                <div className="data-grid">
                    <DataItem label="Agreement Type" value={formData.agreementType} />
                    <DataItem label="Description" value={formData.agreementDescription} />
                </div>
            </ReviewSection>

            {/* Party Details Section */}
            <ReviewSection 
                id="party" 
                icon="👥" 
                title="Party Details" 
                isOpen={expandedSections.party} 
                toggle={() => toggleSection('party')}
            >
                <div className="data-grid">
                    <div>
                        <h4 style={{marginTop:0, marginBottom:'10px'}}>Seller's Details</h4>
                        <div style={{display:'grid', gap:'15px'}}>
                            <DataItem label="Seller's Full Name" value={formData.sellerFullName} />
                            <DataItem label="Seller's Father/Husband Name" value={formData.sellerFatherName || 'Not provided'} />
                            <DataItem label="Seller's Age" value={formData.sellerAge} />
                            <DataItem label="Seller's Mobile" value={formData.sellerMobile || 'Not provided'} />
                            <DataItem label="Seller's Email Address" value={formData.sellerEmail} />
                            <DataItem label="Seller's Address" value={formData.sellerAddress || 'Not provided'} />
                            <DataItem label="Seller's City" value={formData.sellerCity} />
                            <DataItem label="Seller's State" value={formData.sellerState || 'Not provided'} />
                             <DataItem label="Seller's PIN Code" value={formData.sellerPinCode} />
                             <DataItem label="Seller's ID Type" value={formData.sellerIdType || 'Not provided'} />
                             <DataItem label="Seller's ID Number" value={formData.sellerIdNumber || 'Not provided'} />
                             <DataItem label="Seller's ID Proof" value={formData.sellerIdProof ? formData.sellerIdProof.name : 'Not uploaded'} isMissing={!formData.sellerIdProof} />
                        </div>
                    </div>
                    <div>
                        <h4 style={{marginTop:0, marginBottom:'10px'}}>Buyer's Details</h4>
                        <div style={{display:'grid', gap:'15px'}}>
                             <DataItem label="Buyer's Full Name" value={formData.buyerFullName} />
                             <DataItem label="Buyer's Father/Husband Name" value={formData.buyerFatherName || 'Not provided'} />
                             <DataItem label="Buyer's Age" value={formData.buyerAge} />
                             <DataItem label="Buyer's Mobile" value={formData.buyerMobile || 'Not provided'} />
                             <DataItem label="Buyer's Email Address" value={formData.buyerEmail} />
                             <DataItem label="Buyer's Address" value={formData.buyerAddress || 'Not provided'} />
                             <DataItem label="Buyer's City" value={formData.buyerCity} />
                             <DataItem label="Buyer's State" value={formData.buyerState || 'Not provided'} />
                             <DataItem label="Buyer's PIN Code" value={formData.buyerPinCode || 'Not provided'} />
                             <DataItem label="Buyer's ID Type" value={formData.buyerIdType || 'Not provided'} />
                             <DataItem label="Buyer's ID Number" value={formData.buyerIdNumber || 'Not provided'} />
                             <DataItem label="Buyer's ID Proof" value={formData.buyerIdProof ? formData.buyerIdProof.name : 'Not uploaded'} isMissing={!formData.buyerIdProof} />
                        </div>
                    </div>
                </div>
            </ReviewSection>

            {/* Property Details Section */}
            <ReviewSection 
                id="property" 
                icon="🏠" 
                title="Property Details" 
                isOpen={expandedSections.property} 
                toggle={() => toggleSection('property')}
            >
                 <div className="data-grid">
                    <DataItem label="Property Type" value={formData.propertyType} />
                    <DataItem label="Property Address" value={formData.propertyAddress} />
                    <DataItem label="Landmark" value={formData.propertyLandmark || 'Not provided'} />
                    <DataItem label="City" value={formData.propertyCity || 'Not provided'} />
                    <DataItem label="State" value={formData.propertyState || 'Not provided'} />
                    <DataItem label="PIN Code" value={formData.propertyPinCode || 'Not provided'} />
                    <DataItem label="Total Area" value={formData.totalArea ? `${formData.totalArea} ${formData.totalAreaUnit}` : 'Not provided'} />
                    <DataItem label="Built-up Area" value={formData.builtUpArea ? `${formData.builtUpArea} Sq.ft` : 'Not provided'} />
                    <DataItem label="Floor Number" value={formData.floorNumber || 'Not provided'} />
                    <DataItem label="Number of Rooms" value={formData.numberOfRooms || 'Not provided'} />
                    <DataItem label="Parking Availability" value={formData.parkingAvailability} />
                    <DataItem label="Furnished Status" value={formData.furnishedStatus} />
                    <DataItem label="East Boundary" value={formData.eastBoundary} />
                    <DataItem label="West Boundary" value={formData.westBoundary || 'Not provided'} />
                    <DataItem label="North Boundary" value={formData.northBoundary} />
                    <DataItem label="South Boundary" value={formData.southBoundary || 'Not provided'} />
                </div>
            </ReviewSection>

            {/* Financial & Legal Terms Section */}
            <ReviewSection 
                id="financial" 
                icon="💰" 
                title="Financial & Legal Terms" 
                isOpen={expandedSections.financial} 
                toggle={() => toggleSection('financial')}
            >
                <div className="data-grid">
                    <DataItem label="Total Sale Amount" value={formatCurrency(formData.totalSaleAmount)} />
                    <DataItem label="Advance Amount" value={formatCurrency(formData.advanceAmount)} />
                    <DataItem label="Balance Amount" value={formatCurrency(formData.totalSaleAmount && formData.advanceAmount ? parseFloat(formData.totalSaleAmount) - parseFloat(formData.advanceAmount) : '')} />
                    <DataItem label="Payment Mode" value={formData.paymentMode || 'Not selected'} />
                    <DataItem label="Balance Payment Due Date" value={formData.balancePaymentDueDate || 'Not set'} />
                    <DataItem label="Possession Date" value={formData.possessionDate} />
                    <DataItem label="Registration Responsibility" value={formData.registrationResponsibility || 'Not selected'} />
                    <DataItem label="Agreement Date" value={formData.agreementDate || 'Not set'} />
                    <DataItem label="Jurisdiction" value={formData.jurisdiction || 'Not provided'} />
                    <DataItem label="Termination Clause" value={formData.terminationClause || 'Not provided'} />
                    <DataItem label="Penalty Clause" value={formData.penaltyClause || 'Not provided'} />
                    <DataItem label="Dispute Resolution Method" value={formData.disputeResolutionMethod || 'Not provided'} />
                </div>
            </ReviewSection>

             {/* Document Upload Section */}
             <ReviewSection 
                id="documents" 
                icon="☁️" 
                title="Document Upload" 
                isOpen={expandedSections.documents} 
                toggle={() => toggleSection('documents')}
            >
                <div className="data-grid">
                    <div>
                        <span className="data-label">Property Photos</span>
                        {formData.propertyPhotos && formData.propertyPhotos.length > 0 ? (
                            formData.propertyPhotos.map((file, idx) => (
                                <div key={idx} className="file-list-item">{file.name}</div>
                            ))
                        ) : (
                            <DataItem isMissing={true} />
                        )}
                    </div>
                    <div>
                         <span className="data-label">Ownership Proof</span>
                         {formData.ownershipProof ? (
                            <div className="file-list-item">{formData.ownershipProof.name}</div>
                         ) : (
                            <DataItem isMissing={true} />
                         )}
                    </div>
                    <div>
                         <span className="data-label">Tax Receipt</span>
                         {formData.taxReceipt ? (
                            <div className="file-list-item">{formData.taxReceipt.name}</div>
                         ) : (
                            <DataItem isMissing={true} />
                         )}
                    </div>
                    <div>
                         <span className="data-label">Previous Agreement</span>
                         {formData.previousAgreement ? (
                            <div className="file-list-item">{formData.previousAgreement.name}</div>
                         ) : (
                            <DataItem isMissing={true} />
                         )}
                    </div>
                </div>
            </ReviewSection>

            <div className="checkbox-field">
                <input type="checkbox" id="confirm-review" className="checkbox-input" />
                <label htmlFor="confirm-review" className="checkbox-label">I confirm all details are correct and legally valid. I understand that any inaccuracies could affect the validity of the agreement.</label>
            </div>

            <div className="legal-disclaimer">
                <div className="disclaimer-title">Important Legal Disclaimer</div>
                <p className="disclaimer-text">
                    This document is generated based on the information provided by you. While the LegalDoc Generator aims to start accurate and legally sound agreements, it is not a substitute for professional legal advice. Users are strongly advised to consult with a qualified legal professional to review the generated document to ensure it meets their specific needs and complies with all applicable local laws and regulations. The legal validity of this document depends entirely on the accuracy of the information provided and adherence to local legal requirements.
                </p>
            </div>

            <div className="footer-actions">
                <button className="btn btn-back" onClick={() => navigate(-1)}>Back</button>
                <button className="btn btn-continue active" onClick={() => navigate('/agreement/generate-download')}>Continue</button>
            </div>
        </div>
    );
};

export default ReviewConfirmation;
