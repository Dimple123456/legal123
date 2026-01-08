import React, { useState } from 'react';
import './SelectAgreement.css';
import { useNavigate } from 'react-router-dom';
import { useAgreement } from '../../context/AgreementContext';
import { FaUserCircle } from 'react-icons/fa';

// SVG Icons
const SellingIcon = () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#007bff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path>
        <line x1="4" y1="22" x2="4" y2="15"></line>
    </svg>
);

const RentalIcon = () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#007bff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
        <polyline points="14 2 14 8 20 8"></polyline>
        <line x1="16" y1="13" x2="8" y2="13"></line>
        <line x1="16" y1="17" x2="8" y2="17"></line>
        <polyline points="10 9 9 9 8 9"></polyline>
    </svg>
);

const SelectAgreement = () => {
    const navigate = useNavigate();
    const { updateFormData } = useAgreement();
    const [selected, setSelected] = useState(null);

    const agreementTypes = {
        selling: {
            type: 'Property Selling Agreement',
            description: 'A legally binding contract between a seller and a buyer for the transfer of property ownership, specifying terms, conditions, and transfer of title.'
        },
        rental: {
            type: 'Property Rental/Lease Agreement',
            description: 'For leasing a property for a fixed period under specific terms and conditions.'
        }
    };

    const handleSelect = (type) => {
        setSelected(type);
        // Save to context
        updateFormData({
            agreementType: agreementTypes[type].type,
            agreementDescription: agreementTypes[type].description
        });
    };

    const handleContinue = () => {
        if (selected) {
            console.log("Selected Agreement:", selected);
            navigate('/agreement/party-details'); 
        }
    };

    return (
        <div className="agreement-container">
            {/* Header */}
            <header className="agreement-header">
                <img src="/logo.png" alt="Logo" className="header-logo" />
                <div className="user-avatar-container">
                    <FaUserCircle className="user-avatar" size={40} color="#007bff" />
                    <span className="status-dot"></span>
                </div>
            </header>

            {/* Progress */}
            <div className="step-indicator">
                <span className="step-text">Step 1 of 7</span>
                <div className="progress-bar">
                    <div className="progress-fill"></div>
                </div>
            </div>

            {/* Content */}
            <div className="agreement-content">
                <h1 className="title">Select Agreement Type</h1>
                <p className="subtitle">
                    To begin, please choose the type of property agreement you wish to generate. 
                    This selection will tailor the subsequent steps and required information.
                </p>

                <div className="cards-container">
                    <div 
                        className={`selection-card ${selected === 'selling' ? 'selected' : ''}`}
                        onClick={() => handleSelect('selling')}
                    >
                        <div className="card-icon">
                            <SellingIcon />
                        </div>
                        <h3 className="card-title">Property Selling Agreement</h3>
                        <p className="card-description">
                            For the transfer of ownership of a property from a seller to a buyer.
                        </p>
                        <p className="card-example">
                            Example: Used when buying or selling residential or commercial real estate.
                        </p>
                    </div>

                    <div 
                        className={`selection-card ${selected === 'rental' ? 'selected' : ''}`}
                        onClick={() => handleSelect('rental')}
                    >
                        <div className="card-icon">
                            <RentalIcon />
                        </div>
                        <h3 className="card-title">Property Rental/Lease Agreement</h3>
                        <p className="card-description">
                            For leasing a property for a fixed period under specific terms and conditions.
                        </p>
                        <p className="card-example">
                            Example: Used when renting out an apartment, house, or office space to a tenant.
                        </p>
                    </div>
                </div>

                <div className="footer-actions">
                    <button className="btn btn-back">Back</button>
                    <button 
                        className={`btn btn-continue ${selected ? 'active' : ''}`}
                        onClick={handleContinue}
                        disabled={!selected}
                    >
                        Continue
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SelectAgreement;
