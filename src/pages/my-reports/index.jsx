import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ReportFilters from './components/ReportFilters';
import ReportsTable from './components/ReportsTable';
import BulkActions from './components/BulkActions';
import ReportDetailModal from './components/ReportDetailModal';
import TablePagination from './components/TablePagination';

const MyReports = () => {
  const navigate = useNavigate();
  const [selectedReports, setSelectedReports] = useState([]);
  const [filters, setFilters] = useState({
    searchTerm: '',
    reportType: '',
    dateRange: { start: '', end: '' },
    status: ''
  });
  const [sortConfig, setSortConfig] = useState({ key: 'uploadDate', direction: 'desc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [selectedReport, setSelectedReport] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Mock reports data
  const mockReports = [
    {
      id: 1,
      name: "Complete Blood Count (CBC)",
      patientName: "John Anderson",
      patientAge: "45 years",
      patientGender: "Male",
      type: "blood_test",
      uploadDate: "2025-01-04",
      status: "processed",
      fileSize: "2.4 MB",
      lab: "City Medical Center",
      doctor: "Dr. Sarah Wilson",
      summary: "Complete blood count analysis showing overall good health with minor attention needed for cholesterol levels.",
      keyValues: [
        { name: "Hemoglobin", value: "14.2", unit: "g/dL", normalRange: "13.5-17.5" },
        { name: "White Blood Cells", value: "7.8", unit: "K/μL", normalRange: "4.0-11.0" },
        { name: "Platelets", value: "285", unit: "K/μL", normalRange: "150-450" },
        { name: "Hematocrit", value: "42.1", unit: "%", normalRange: "38.8-50.0" }
      ]
    },
    {
      id: 2,
      name: "Lipid Profile Analysis",
      patientName: "Sarah Johnson",
      patientAge: "38 years",
      patientGender: "Female",
      type: "blood_test",
      uploadDate: "2025-01-03",
      status: "reviewed",
      fileSize: "1.8 MB",
      lab: "Metro Health Labs",
      doctor: "Dr. Michael Chen",
      summary: "Lipid profile showing elevated cholesterol levels requiring dietary modifications and follow-up testing.",
      keyValues: [
        { name: "Total Cholesterol", value: "245", unit: "mg/dL", normalRange: "125-200" },
        { name: "HDL Cholesterol", value: "45", unit: "mg/dL", normalRange: "40-60" },
        { name: "LDL Cholesterol", value: "165", unit: "mg/dL", normalRange: "100-129" },
        { name: "Triglycerides", value: "175", unit: "mg/dL", normalRange: "150-199" }
      ]
    },
    {
      id: 3,
      name: "Chest X-Ray Report",
      patientName: "Michael Davis",
      patientAge: "52 years",
      patientGender: "Male",
      type: "radiology",
      uploadDate: "2025-01-02",
      status: "flagged",
      fileSize: "5.2 MB",
      lab: "Regional Imaging Center",
      doctor: "Dr. Emily Rodriguez",
      summary: "Chest X-ray showing clear lung fields with no acute abnormalities detected. Heart size within normal limits.",
      keyValues: [
        { name: "Heart Size", value: "Normal", unit: "", normalRange: "Normal" },
        { name: "Lung Fields", value: "Clear", unit: "", normalRange: "Clear" },
        { name: "Bone Structure", value: "Intact", unit: "", normalRange: "Intact" }
      ]
    },
    {
      id: 4,
      name: "Thyroid Function Test",
      patientName: "Lisa Wilson",
      patientAge: "29 years",
      patientGender: "Female",
      type: "endocrinology",
      uploadDate: "2025-01-01",
      status: "processed",
      fileSize: "1.5 MB",
      lab: "Endocrine Specialists Lab",
      doctor: "Dr. Robert Kim",
      summary: "Thyroid function tests showing normal TSH and T4 levels indicating healthy thyroid function.",
      keyValues: [
        { name: "TSH", value: "2.1", unit: "mIU/L", normalRange: "0.4-4.0" },
        { name: "Free T4", value: "1.3", unit: "ng/dL", normalRange: "0.8-1.8" },
        { name: "Free T3", value: "3.2", unit: "pg/mL", normalRange: "2.3-4.2" }
      ]
    },
    {
      id: 5,
      name: "Cardiac Enzyme Panel",
      patientName: "Robert Brown",
      patientAge: "61 years",
      patientGender: "Male",
      type: "cardiology",
      uploadDate: "2024-12-30",
      status: "pending",
      fileSize: "2.1 MB",
      lab: "Heart Care Institute",
      doctor: "Dr. Jennifer Lee",
      summary: "Cardiac enzyme panel showing normal levels with no indication of recent cardiac events.",
      keyValues: [
        { name: "Troponin I", value: "0.02", unit: "ng/mL", normalRange: "0.00-0.04" },
        { name: "CK-MB", value: "3.2", unit: "ng/mL", normalRange: "0.0-6.3" },
        { name: "Myoglobin", value: "45", unit: "ng/mL", normalRange: "25-72" }
      ]
    },
    {
      id: 6,
      name: "Liver Function Panel",
      patientName: "Amanda Garcia",
      patientAge: "34 years",
      patientGender: "Female",
      type: "pathology",
      uploadDate: "2024-12-28",
      status: "processed",
      fileSize: "1.9 MB",
      lab: "Comprehensive Labs",
      doctor: "Dr. David Park",
      summary: "Liver function tests showing all parameters within normal ranges indicating healthy liver function.",
      keyValues: [
        { name: "ALT", value: "28", unit: "U/L", normalRange: "7-56" },
        { name: "AST", value: "32", unit: "U/L", normalRange: "10-40" },
        { name: "Bilirubin Total", value: "0.8", unit: "mg/dL", normalRange: "0.3-1.2" },
        { name: "Alkaline Phosphatase", value: "78", unit: "U/L", normalRange: "44-147" }
      ]
    }
  ];

  // Filter and sort reports
  const filteredAndSortedReports = useMemo(() => {
    let filtered = mockReports?.filter(report => {
      const matchesSearch = !filters?.searchTerm || 
        report?.name?.toLowerCase()?.includes(filters?.searchTerm?.toLowerCase()) ||
        report?.patientName?.toLowerCase()?.includes(filters?.searchTerm?.toLowerCase()) ||
        report?.keyValues?.some(value => 
          value?.name?.toLowerCase()?.includes(filters?.searchTerm?.toLowerCase())
        );

      const matchesType = !filters?.reportType || report?.type === filters?.reportType;
      const matchesStatus = !filters?.status || report?.status === filters?.status;

      const matchesDateRange = (!filters?.dateRange?.start || report?.uploadDate >= filters?.dateRange?.start) &&
                              (!filters?.dateRange?.end || report?.uploadDate <= filters?.dateRange?.end);

      return matchesSearch && matchesType && matchesStatus && matchesDateRange;
    });

    // Sort reports
    if (sortConfig?.key) {
      filtered?.sort((a, b) => {
        let aValue = a?.[sortConfig?.key];
        let bValue = b?.[sortConfig?.key];

        if (sortConfig?.key === 'uploadDate') {
          aValue = new Date(aValue);
          bValue = new Date(bValue);
        }

        if (aValue < bValue) return sortConfig?.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig?.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [filters, sortConfig]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedReports?.length / itemsPerPage);
  const paginatedReports = filteredAndSortedReports?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleSort = (key) => {
    setSortConfig(prevConfig => ({
      key,
      direction: prevConfig?.key === key && prevConfig?.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleViewReport = (report) => {
    setSelectedReport(report);
    setIsModalOpen(true);
  };

  const handleChatWithReport = (report) => {
    navigate('/chat-assistant', { state: { selectedReport: report } });
  };

  const handleExport = async (reportIds, format) => {
    // Simulate export process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const selectedReportsData = mockReports?.filter(report => reportIds?.includes(report?.id));
    
    if (format === 'csv') {
      const csvContent = selectedReportsData?.map(report => 
        `${report?.name},${report?.patientName},${report?.type},${report?.uploadDate},${report?.status}`
      )?.join('\n');
      
      const blob = new Blob([`Name,Patient,Type,Date,Status\n${csvContent}`], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `medical_reports_${new Date()?.toISOString()?.split('T')?.[0]}.csv`;
      a?.click();
      URL.revokeObjectURL(url);
    }
    
    // Show success message (you can implement toast notifications here)
    console.log(`Exported ${reportIds?.length} reports in ${format} format`);
  };

  const handleBulkAnalysis = async (reportIds) => {
    // Simulate bulk analysis process
    await new Promise(resolve => setTimeout(resolve, 3000));
    console.log(`Analyzed ${reportIds?.length} reports`);
  };

  const handleSelectionChange = (newSelection) => {
    setSelectedReports(newSelection);
  };

  const handleClearSelection = () => {
    setSelectedReports([]);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg">
                <Icon name="FileText" size={24} className="text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">My Reports</h1>
                <p className="text-muted-foreground">
                  Manage and analyze your medical reports with AI-powered insights
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                onClick={() => navigate('/upload-report')}
                iconName="Upload"
                iconPosition="left"
              >
                Upload New Report
              </Button>
              <Button
                variant="default"
                onClick={() => navigate('/chat-assistant')}
                iconName="MessageSquare"
                iconPosition="left"
              >
                AI Assistant
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-foreground">{mockReports?.length}</p>
                <p className="text-sm text-muted-foreground">Total Reports</p>
              </div>
              <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg">
                <Icon name="FileText" size={20} className="text-primary" />
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-success">
                  {mockReports?.filter(r => r?.status === 'processed')?.length}
                </p>
                <p className="text-sm text-muted-foreground">Processed</p>
              </div>
              <div className="flex items-center justify-center w-12 h-12 bg-success/10 rounded-lg">
                <Icon name="CheckCircle" size={20} className="text-success" />
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-warning">
                  {mockReports?.filter(r => r?.status === 'pending')?.length}
                </p>
                <p className="text-sm text-muted-foreground">Pending</p>
              </div>
              <div className="flex items-center justify-center w-12 h-12 bg-warning/10 rounded-lg">
                <Icon name="Clock" size={20} className="text-warning" />
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-error">
                  {mockReports?.filter(r => r?.status === 'flagged')?.length}
                </p>
                <p className="text-sm text-muted-foreground">Flagged</p>
              </div>
              <div className="flex items-center justify-center w-12 h-12 bg-error/10 rounded-lg">
                <Icon name="AlertTriangle" size={20} className="text-error" />
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <ReportFilters
          onFiltersChange={handleFiltersChange}
          totalReports={mockReports?.length}
          filteredCount={filteredAndSortedReports?.length}
        />

        {/* Bulk Actions */}
        <BulkActions
          selectedReports={selectedReports}
          onExport={handleExport}
          onBulkAnalysis={handleBulkAnalysis}
          onClearSelection={handleClearSelection}
        />

        {/* Reports Table */}
        <ReportsTable
          reports={paginatedReports}
          onViewReport={handleViewReport}
          onChatWithReport={handleChatWithReport}
          selectedReports={selectedReports}
          onSelectionChange={handleSelectionChange}
          sortConfig={sortConfig}
          onSort={handleSort}
        />

        {/* Pagination */}
        <TablePagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filteredAndSortedReports?.length}
          itemsPerPage={itemsPerPage}
          onPageChange={handlePageChange}
          onItemsPerPageChange={handleItemsPerPageChange}
        />
      </div>
      {/* Report Detail Modal */}
      <ReportDetailModal
        report={selectedReport}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onChatWithReport={handleChatWithReport}
      />
    </div>
  );
};

export default MyReports;