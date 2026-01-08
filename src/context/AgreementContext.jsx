import React, { createContext, useContext, useState } from 'react';

// Create the context
const AgreementContext = createContext();

// Default/dummy data
const defaultData = {
    // Agreement Type
    agreementType: 'Property Selling Agreement',
    agreementDescription: 'A legally binding contract between a seller and a buyer for the transfer of property ownership, specifying terms, conditions, and transfer of title.',
    
    // Party Details - Seller
    sellerFullName: 'Aarav Sharma',
    sellerFatherName: '',
    sellerAge: '45',
    sellerMobile: '',
    sellerEmail: 'aarav.sharma@example.com',
    sellerAddress: '',
    sellerCity: 'Gurugram',
    sellerState: '',
    sellerPinCode: '122001',
    sellerIdType: '',
    sellerIdNumber: '',
    sellerIdProof: null,
    
    // Party Details - Buyer
    buyerFullName: 'Priya Singh',
    buyerFatherName: '',
    buyerAge: '32',
    buyerMobile: '',
    buyerEmail: 'priya.singh@example.com',
    buyerAddress: '',
    buyerCity: 'Gurugram',
    buyerState: '',
    buyerPinCode: '',
    buyerIdType: '',
    buyerIdNumber: '',
    buyerIdProof: null,
    
    // Property Details
    propertyType: 'Residential',
    propertyAddress: 'Flat 101, Green Apartments, Sector 18, Gurugram',
    propertyLandmark: '',
    propertyCity: '',
    propertyState: '',
    propertyPinCode: '',
    totalArea: '1500',
    totalAreaUnit: 'Sq.ft',
    builtUpArea: '1200',
    floorNumber: '',
    numberOfRooms: '',
    parkingAvailability: 'Yes',
    furnishedStatus: 'Semi-Furnished',
    eastBoundary: 'Road facing Sector 18',
    westBoundary: '',
    northBoundary: 'Building B',
    southBoundary: '',
    
    // Financial & Legal Terms
    totalSaleAmount: '8500000',
    advanceAmount: '1000000',
    paymentMode: 'Bank Transfer',
    balanceAmount: '',
    balancePaymentDueDate: '',
    possessionDate: '2023-12-31',
    registrationResponsibility: '',
    agreementDate: '',
    jurisdiction: '',
    terminationClause: '',
    penaltyClause: '',
    disputeResolutionMethod: '',
    
    // Document Upload
    propertyPhotos: [],
    ownershipProof: null,
    taxReceipt: null,
    previousAgreement: null
};

// Provider component
export const AgreementProvider = ({ children }) => {
    const [formData, setFormData] = useState(defaultData);

    // Update specific fields
    const updateFormData = (updates) => {
        setFormData(prev => ({
            ...prev,
            ...updates
        }));
    };

    // Reset to default data
    const resetFormData = () => {
        setFormData(defaultData);
    };

    const value = {
        formData,
        updateFormData,
        resetFormData
    };

    return (
        <AgreementContext.Provider value={value}>
            {children}
        </AgreementContext.Provider>
    );
};

// Custom hook to use the context
export const useAgreement = () => {
    const context = useContext(AgreementContext);
    if (!context) {
        throw new Error('useAgreement must be used within an AgreementProvider');
    }
    return context;
};

export default AgreementContext;
