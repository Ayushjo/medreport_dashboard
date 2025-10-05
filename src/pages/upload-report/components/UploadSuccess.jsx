import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const UploadSuccess = ({ uploadedReport, onUploadAnother }) => {
  const extractedValues = uploadedReport?.extractedData || {};
  const valueCount = Object.keys(extractedValues)?.length;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Success Header */}
      <div className="text-center space-y-4">
        <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center mx-auto">
          <Icon name="CheckCircle" size={40} color="white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground">Upload Successful!</h2>
          <p className="text-muted-foreground mt-2">
            Your medical report has been processed and saved successfully.
          </p>
        </div>
      </div>
      {/* Report Summary */}
      <div className="bg-card border border-border rounded-lg p-6 space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Report Summary</h3>
        
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <span className="text-sm font-medium text-muted-foreground">Report Title</span>
            <p className="text-foreground">{uploadedReport?.title || 'Medical Report'}</p>
          </div>
          
          <div className="space-y-2">
            <span className="text-sm font-medium text-muted-foreground">Category</span>
            <p className="text-foreground capitalize">
              {uploadedReport?.category?.replace('-', ' ') || 'General'}
            </p>
          </div>
          
          <div className="space-y-2">
            <span className="text-sm font-medium text-muted-foreground">Upload Date</span>
            <p className="text-foreground">
              {new Date()?.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>
          
          <div className="space-y-2">
            <span className="text-sm font-medium text-muted-foreground">Data Points Extracted</span>
            <p className="text-foreground font-semibold">{valueCount} values</p>
          </div>
        </div>
      </div>
      {/* Extracted Data Preview */}
      {valueCount > 0 && (
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Extracted Medical Data</h3>
          
          <div className="grid gap-3 sm:grid-cols-2">
            {Object.entries(extractedValues)?.slice(0, 6)?.map(([key, value]) => (
              <div key={key} className="bg-muted/50 rounded-lg p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                    {key?.replace(/([A-Z])/g, ' $1')?.trim()}
                  </span>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <span className="text-xs text-success">High</span>
                  </div>
                </div>
                <p className="text-sm font-semibold text-foreground">{value}</p>
              </div>
            ))}
          </div>
          
          {valueCount > 6 && (
            <p className="text-sm text-muted-foreground text-center">
              +{valueCount - 6} more values extracted
            </p>
          )}
        </div>
      )}
      {/* Next Steps */}
      <div className="bg-accent/10 border border-accent/20 rounded-lg p-6 space-y-4">
        <h3 className="text-lg font-semibold text-foreground">What's Next?</h3>
        
        <div className="space-y-3">
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <Icon name="MessageSquare" size={14} color="white" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Chat with AI Assistant</p>
              <p className="text-xs text-muted-foreground">
                Ask questions about your report and get instant insights
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <Icon name="FileText" size={14} color="white" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">View All Reports</p>
              <p className="text-xs text-muted-foreground">
                Browse and manage your complete medical history
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <Icon name="BarChart3" size={14} color="white" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Track Trends</p>
              <p className="text-xs text-muted-foreground">
                Monitor changes in your health metrics over time
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Link to="/chat-assistant" className="sm:flex-1">
          <Button
            variant="default"
            size="lg"
            iconName="MessageSquare"
            iconPosition="left"
            fullWidth
          >
            Chat with AI Assistant
          </Button>
        </Link>
        
        <Link to="/my-reports" className="sm:flex-1">
          <Button
            variant="outline"
            size="lg"
            iconName="FileText"
            iconPosition="left"
            fullWidth
          >
            View All Reports
          </Button>
        </Link>
        
        <Button
          variant="secondary"
          size="lg"
          iconName="Plus"
          iconPosition="left"
          onClick={onUploadAnother}
          className="sm:w-auto"
        >
          Upload Another
        </Button>
      </div>
    </div>
  );
};

export default UploadSuccess;