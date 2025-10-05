import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const FilePreview = ({ files, onRemoveFile, extractedData }) => {
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  const getFileIcon = (file) => {
    if (file?.type === 'application/pdf') return 'FileText';
    if (file?.type?.startsWith('image/')) return 'Image';
    return 'File';
  };

  const getFilePreview = (file) => {
    if (file?.type?.startsWith('image/')) {
      return URL.createObjectURL(file);
    }
    return null;
  };

  if (files?.length === 0) return null;

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground">Selected Files</h3>
      <div className="grid gap-4 md:grid-cols-2">
        {files?.map((file, index) => {
          const previewUrl = getFilePreview(file);
          const fileData = extractedData?.[index];
          
          return (
            <div key={index} className="bg-card border border-border rounded-lg p-4 space-y-4">
              {/* File Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3 flex-1 min-w-0">
                  {previewUrl ? (
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      <Image
                        src={previewUrl}
                        alt={file?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                      <Icon name={getFileIcon(file)} size={24} className="text-muted-foreground" />
                    </div>
                  )}
                  
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate" title={file?.name}>
                      {file?.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {formatFileSize(file?.size)} • {file?.type?.split('/')?.[1]?.toUpperCase()}
                    </p>
                  </div>
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="X"
                  onClick={() => onRemoveFile(index)}
                  className="flex-shrink-0 ml-2"
                />
              </div>
              {/* Extracted Data Preview */}
              {fileData && (
                <div className="border-t border-border pt-4">
                  <h4 className="text-sm font-medium text-foreground mb-3">Extracted Medical Data</h4>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {Object.entries(fileData)?.map(([key, value]) => (
                      <div key={key} className="bg-muted/50 rounded-lg p-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                            {key?.replace(/([A-Z])/g, ' $1')?.trim()}
                          </span>
                          <div className="flex items-center space-x-1">
                            <div className="w-2 h-2 bg-success rounded-full"></div>
                            <span className="text-xs text-success">95%</span>
                          </div>
                        </div>
                        <p className="text-sm font-semibold text-foreground mt-1">
                          {value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {/* Processing Status */}
              {!fileData && (
                <div className="border-t border-border pt-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-sm text-muted-foreground">Analyzing medical data...</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FilePreview;