import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AgreementProvider } from './context/AgreementContext';
import Login from './pages/Login/Login';
import SelectAgreement from './pages/Agreement/SelectAgreement';
import PartyDetails from './pages/PartyDetails/PartyDetails';
import PropertyDetails from './pages/PropertyDetails/PropertyDetails';
import FinancialLegalTerms from './pages/FinancialLegalTerms/FinancialLegalTerms';
import DocumentUpload from './pages/DocumentUpload/DocumentUpload';
import ReviewConfirmation from './pages/ReviewConfirmation/ReviewConfirmation';
import GenerateDownload from './pages/GenerateDownload/GenerateDownload';

function App() {
  return (
    <Router>
      <AgreementProvider>
        <div className="App">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/agreement" element={<SelectAgreement />} />
            <Route path="/agreement/party-details" element={<PartyDetails />} />
            <Route path="/agreement/property-details" element={<PropertyDetails />} />
            <Route path="/agreement/financial-legal-terms" element={<FinancialLegalTerms />} />
            <Route path="/agreement/document-upload" element={<DocumentUpload />} />
            <Route path="/agreement/review-confirmation" element={<ReviewConfirmation />} />
            <Route path="/agreement/generate-download" element={<GenerateDownload />} />
          </Routes>
        </div>
      </AgreementProvider>
    </Router>
  );
}

export default App;

