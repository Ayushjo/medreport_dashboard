import React, { useState, useCallback } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FileUploadZone = ({ onFileSelect, isUploading, acceptedFiles }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [dragCounter, setDragCounter] = useState(0);

  const handleDragEnter = useCallback((e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragCounter(prev => prev + 1);
    if (e?.dataTransfer?.items && e?.dataTransfer?.items?.length > 0) {
      setIsDragOver(true);
    }
  }, []);

  const handleDragLeave = useCallback((e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragCounter(prev => prev - 1);
    if (dragCounter === 1) {
      setIsDragOver(false);
    }
  }, [dragCounter]);

  const handleDragOver = useCallback((e) => {
    e?.preventDefault();
    e?.stopPropagation();
  }, []);

  const handleDrop = useCallback((e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setIsDragOver(false);
    setDragCounter(0);

    const files = Array.from(e?.dataTransfer?.files);
    const validFiles = files?.filter(file => 
      file?.type === 'application/pdf' || file?.type?.startsWith('image/')
    );

    if (validFiles?.length > 0) {
      onFileSelect(validFiles);
    }
  }, [onFileSelect]);

  const handleFileInput = useCallback((e) => {
    const files = Array.from(e?.target?.files);
    if (files?.length > 0) {
      onFileSelect(files);
    }
  }, [onFileSelect]);

  return (
    <div
      className={`relative border-2 border-dashed rounded-xl p-8 transition-all duration-300 ${
        isDragOver
          ? 'border-primary bg-primary/5 scale-[1.02]'
          : 'border-border hover:border-primary/50 hover:bg-muted/30'
      } ${isUploading ? 'pointer-events-none opacity-60' : ''}`}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className="flex flex-col items-center justify-center space-y-6">
        {/* Upload Icon */}
        <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
          isDragOver ? 'bg-primary text-white scale-110' : 'bg-muted text-muted-foreground'
        }`}>
          <Icon 
            name={isDragOver ? "Upload" : "FileText"} 
            size={32} 
            className="transition-transform duration-300"
          />
        </div>

        {/* Upload Text */}
        <div className="text-center space-y-2">
          <h3 className="text-xl font-semibold text-foreground">
            {isDragOver ? 'Drop files here' : 'Upload Medical Reports'}
          </h3>
          <p className="text-muted-foreground max-w-md">
            Drag and drop your PDF or image files here, or click to browse. 
            Maximum file size: 10MB per file.
          </p>
        </div>

        {/* Supported Formats */}
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Icon name="FileText" size={16} />
            <span>PDF</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Image" size={16} />
            <span>JPG, PNG</span>
          </div>
        </div>

        {/* Browse Button */}
        <div className="relative">
          <input
            type="file"
            multiple
            accept=".pdf,image/*"
            onChange={handleFileInput}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            disabled={isUploading}
          />
          <Button
            variant="outline"
            size="lg"
            iconName="FolderOpen"
            iconPosition="left"
            disabled={isUploading}
          >
            Browse Files
          </Button>
        </div>
      </div>

      {/* Loading Overlay */}
      {isUploading && (
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm rounded-xl flex items-center justify-center">
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
            <span className="text-foreground font-medium">Processing files...</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileUploadZone;