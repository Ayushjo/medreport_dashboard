import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import FileUploadZone from './components/FileUploadZone';
import FilePreview from './components/FilePreview';
import UploadProgress from './components/UploadProgress';
import ReportMetadataForm from './components/ReportMetadataForm';
import UploadSuccess from './components/UploadSuccess';
import Icon from '../../components/AppIcon';

const UploadReport = () => {
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [extractedData, setExtractedData] = useState({});
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(1);
  const [uploadComplete, setUploadComplete] = useState(false);
  const [uploadedReport, setUploadedReport] = useState(null);
  const [metadata, setMetadata] = useState({
    title: '',
    category: '',
    priority: 'normal',
    reportDate: new Date()?.toISOString()?.split('T')?.[0],
    doctorName: '',
    patientId: '',
    notes: ''
  });

  // Mock medical data extraction simulation
  const mockMedicalData = [
    {
      hemoglobin: "14.2 g/dL",
      cholesterol: "185 mg/dL",
      bloodSugar: "95 mg/dL",
      whiteBloodCells: "7,200 cells/μL",
      platelets: "250,000 cells/μL",
      creatinine: "1.1 mg/dL"
    },
    {
      totalProtein: "7.2 g/dL",
      albumin: "4.1 g/dL",
      bilirubin: "0.8 mg/dL",
      alkalinePhosphatase: "85 U/L",
      alt: "28 U/L",
      ast: "32 U/L"
    },
    {
      thyroidStimulatingHormone: "2.1 mIU/L",
      freeT4: "1.3 ng/dL",
      vitaminD: "32 ng/mL",
      vitaminB12: "450 pg/mL",
      folate: "12 ng/mL",
      iron: "95 μg/dL"
    }
  ];

  const handleFileSelect = (files) => {
    setSelectedFiles(files);
    
    // Simulate data extraction for each file
    setTimeout(() => {
      const newExtractedData = {};
      files?.forEach((file, index) => {
        newExtractedData[index] = mockMedicalData?.[index % mockMedicalData?.length];
      });
      setExtractedData(newExtractedData);
    }, 2000);
  };

  const handleRemoveFile = (index) => {
    const newFiles = selectedFiles?.filter((_, i) => i !== index);
    const newExtractedData = { ...extractedData };
    delete newExtractedData?.[index];
    
    setSelectedFiles(newFiles);
    setExtractedData(newExtractedData);
  };

  const handleMetadataChange = (newMetadata) => {
    setMetadata(newMetadata);
  };

  const simulateUploadProgress = () => {
    setIsUploading(true);
    setUploadProgress(0);
    setCurrentStep(1);

    const steps = [
      { step: 1, duration: 1500, progress: 25 },
      { step: 2, duration: 2000, progress: 50 },
      { step: 3, duration: 2500, progress: 75 },
      { step: 4, duration: 1000, progress: 100 }
    ];

    let totalTime = 0;
    steps?.forEach(({ step, duration, progress }) => {
      setTimeout(() => {
        setCurrentStep(step);
        setUploadProgress(progress);
        
        if (step === 4) {
          setTimeout(() => {
            setIsUploading(false);
            setUploadComplete(true);
            
            // Create uploaded report object
            const reportData = {
              id: Date.now(),
              title: metadata?.title || `Medical Report - ${new Date()?.toLocaleDateString()}`,
              category: metadata?.category || 'general',
              priority: metadata?.priority,
              reportDate: metadata?.reportDate,
              doctorName: metadata?.doctorName,
              patientId: metadata?.patientId,
              notes: metadata?.notes,
              uploadDate: new Date()?.toISOString(),
              fileCount: selectedFiles?.length,
              extractedData: Object.values(extractedData)?.reduce((acc, data) => ({ ...acc, ...data }), {}),
              status: 'processed'
            };
            
            setUploadedReport(reportData);
            
            // Save to localStorage (simulating backend storage)
            const existingReports = JSON.parse(localStorage.getItem('medicalReports') || '[]');
            existingReports?.unshift(reportData);
            localStorage.setItem('medicalReports', JSON.stringify(existingReports));
            
          }, 500);
        }
      }, totalTime);
      totalTime += duration;
    });
  };

  const handleSubmit = () => {
    if (selectedFiles?.length === 0) return;
    simulateUploadProgress();
  };

  const handleCancel = () => {
    setSelectedFiles([]);
    setExtractedData({});
    setMetadata({
      title: '',
      category: '',
      priority: 'normal',
      reportDate: new Date()?.toISOString()?.split('T')?.[0],
      doctorName: '',
      patientId: '',
      notes: ''
    });
  };

  const handleUploadAnother = () => {
    setSelectedFiles([]);
    setExtractedData({});
    setUploadComplete(false);
    setUploadedReport(null);
    setUploadProgress(0);
    setCurrentStep(1);
    setMetadata({
      title: '',
      category: '',
      priority: 'normal',
      reportDate: new Date()?.toISOString()?.split('T')?.[0],
      doctorName: '',
      patientId: '',
      notes: ''
    });
  };

  const handleSidebarToggle = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onSidebarToggle={handleSidebarToggle} isSidebarCollapsed={sidebarCollapsed} />
      <Sidebar isCollapsed={sidebarCollapsed} onToggle={handleSidebarToggle} />
      <main className={`pt-16 transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-60'}`}>
        <div className="p-6 max-w-6xl mx-auto space-y-8">
          {/* Page Header */}
          {!uploadComplete && (
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <Icon name="Upload" size={24} color="white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-foreground">Upload Medical Report</h1>
                  <p className="text-muted-foreground">
                    Upload your medical documents for AI-powered analysis and storage
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Upload Complete State */}
          {uploadComplete ? (
            <UploadSuccess 
              uploadedReport={uploadedReport}
              onUploadAnother={handleUploadAnother}
            />
          ) : (
            <div className="space-y-8">
              {/* Upload Progress */}
              <UploadProgress
                isVisible={isUploading}
                progress={uploadProgress}
                currentStep={currentStep}
                totalSteps={4}
              />

              {/* File Upload Zone */}
              {!isUploading && (
                <FileUploadZone
                  onFileSelect={handleFileSelect}
                  isUploading={isUploading}
                  acceptedFiles={selectedFiles}
                />
              )}

              {/* File Preview */}
              {selectedFiles?.length > 0 && !isUploading && (
                <FilePreview
                  files={selectedFiles}
                  onRemoveFile={handleRemoveFile}
                  extractedData={extractedData}
                />
              )}

              {/* Metadata Form */}
              {selectedFiles?.length > 0 && !isUploading && (
                <ReportMetadataForm
                  metadata={metadata}
                  onMetadataChange={handleMetadataChange}
                  onSubmit={handleSubmit}
                  onCancel={handleCancel}
                  isSubmitting={isUploading}
                  hasFiles={selectedFiles?.length > 0}
                />
              )}

              {/* Quick Actions */}
              {selectedFiles?.length === 0 && !isUploading && (
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <button
                      onClick={() => navigate('/my-reports')}
                      className="flex items-center space-x-3 p-4 rounded-lg border border-border hover:bg-muted transition-colors duration-150"
                    >
                      <Icon name="FileText" size={20} className="text-primary" />
                      <div className="text-left">
                        <p className="font-medium text-foreground">View Reports</p>
                        <p className="text-sm text-muted-foreground">Browse existing reports</p>
                      </div>
                    </button>
                    
                    <button
                      onClick={() => navigate('/chat-assistant')}
                      className="flex items-center space-x-3 p-4 rounded-lg border border-border hover:bg-muted transition-colors duration-150"
                    >
                      <Icon name="MessageSquare" size={20} className="text-accent" />
                      <div className="text-left">
                        <p className="font-medium text-foreground">AI Assistant</p>
                        <p className="text-sm text-muted-foreground">Chat about reports</p>
                      </div>
                    </button>
                    
                    <button
                      onClick={() => navigate('/dashboard')}
                      className="flex items-center space-x-3 p-4 rounded-lg border border-border hover:bg-muted transition-colors duration-150"
                    >
                      <Icon name="LayoutDashboard" size={20} className="text-secondary" />
                      <div className="text-left">
                        <p className="font-medium text-foreground">Dashboard</p>
                        <p className="text-sm text-muted-foreground">View overview</p>
                      </div>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default UploadReport;