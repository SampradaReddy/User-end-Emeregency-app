import { useState } from 'react';
import './App.css';
import QRScanner from './components/QRScanner.jsx';
import IssueSelection from './components/IssueSelection.jsx';
import AddressInput from './components/AddressInput.jsx';
import SeveritySelection from './components/SeveritySelection.jsx';
import Confirmation from './components/Confirmation.jsx';
import Information from './components/Information.jsx';
import FirstAidSuggestion from './components/FirstAidSuggestion.jsx'; // ← NEW
import HelpOnTheWay from './components/HelpOnTheWay.jsx';
import { handleEmergencySubmit } from './emergencyService.js';

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [reportData, setReportData] = useState({
    qrCode: '',
    issueType: '',
    address: '',
    severity: '',
    hotelName: 'Grand Hotel',
    hotelAddress: '123 Main St, Hyderabad'
  });

  const updateReportData = (field, value) => {
    setReportData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => setCurrentStep(prev => prev + 1);

  const resetReport = () => {
    setCurrentStep(1);
    setReportData({
      qrCode: '',
      issueType: '',
      address: '',
      severity: '',
      hotelName: 'Grand Hotel',
      hotelAddress: '123 Main St, Hyderabad'
    });
  };

  const submitToFirebase = (infoData = {}) => {
    handleEmergencySubmit({
      emergencyType: reportData.issueType,
      severity: reportData.severity,
      location: reportData.address,
      hotelName: reportData.hotelName,
      hotelAddress: reportData.hotelAddress,
      fullName: infoData.fullName,
      age: infoData.age,
      contactNumber: infoData.contactNumber,
      emergencyContactName: infoData.emergencyContactName,
      emergencyContactNumber: infoData.emergencyContactNumber,
      additionalDetails: infoData.additionalDetails,
    });
    // Store additionalDetails in reportData so FirstAidSuggestion can use it
    setReportData(prev => ({
      ...prev,
      additionalDetails: infoData.additionalDetails || ''
    }));
    nextStep();
  };

  return (
    <div className="w-full max-w-md mx-auto h-[100dvh] flex flex-col bg-[#E53935] overflow-hidden border-x-4 border-black">
      {currentStep === 1 && (
        <QRScanner onScanComplete={(code) => {
          updateReportData('qrCode', code);
          nextStep();
        }} />
      )}
      {currentStep === 2 && (
        <IssueSelection onNext={(issueType) => {
          updateReportData('issueType', issueType);
          nextStep();
        }} />
      )}
      {currentStep === 3 && (
        <AddressInput onNext={(address) => {
          updateReportData('address', address);
          nextStep();
        }} />
      )}
      {currentStep === 4 && (
        <SeveritySelection reportData={reportData} onSubmit={(severity) => {
          updateReportData('severity', severity);
          nextStep();
        }} />
      )}
      {currentStep === 5 && (
        <Confirmation onReset={resetReport} onNext={nextStep} />
      )}
      {currentStep === 6 && (
        <Information
          onNext={(infoData) => submitToFirebase(infoData)}
          onSkip={() => submitToFirebase()}
        />
      )}

      {/* ── NEW: Gemini First Aid step ── */}
      {currentStep === 7 && (
        <FirstAidSuggestion
          reportData={reportData}
          onNext={nextStep}
        />
      )}

      {currentStep === 8 && (
        <HelpOnTheWay onReset={resetReport} />
      )}
    </div>
  );
}

export default App;