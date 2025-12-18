import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ExportModal = ({ isOpen, onClose, onExport }) => {
  const [selectedFormat, setSelectedFormat] = useState('pdf');
  const [includeAnalysis, setIncludeAnalysis] = useState(true);
  const [includeBranding, setIncludeBranding] = useState(true);

  if (!isOpen) return null;

  const exportFormats = [
    { id: 'pdf', name: 'PDF Document', icon: 'FileText', description: 'Professional printable format with branding' },
    { id: 'excel', name: 'Excel Spreadsheet', icon: 'Table', description: 'Editable format for further analysis' },
    { id: 'png', name: 'PNG Image', icon: 'Image', description: 'High-quality image for presentations' },
    { id: 'csv', name: 'CSV Data', icon: 'Database', description: 'Raw data for custom processing' }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-xl max-w-2xl w-full">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">Export Timetable</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-accent rounded transition-colors"
          >
            <Icon name="X" size={20} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">Select Export Format</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {exportFormats?.map(format => (
                <button
                  key={format?.id}
                  onClick={() => setSelectedFormat(format?.id)}
                  className={`p-4 rounded-lg border-2 text-left transition-all ${
                    selectedFormat === format?.id
                      ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded ${selectedFormat === format?.id ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                      <Icon name={format?.icon} size={20} />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-foreground mb-1">{format?.name}</h4>
                      <p className="text-xs text-muted-foreground">{format?.description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">Export Options</h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-muted/30 cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={includeAnalysis}
                  onChange={(e) => setIncludeAnalysis(e?.target?.checked)}
                  className="w-4 h-4 text-primary rounded focus:ring-2 focus:ring-primary"
                />
                <div>
                  <p className="text-sm font-medium text-foreground">Include Analysis</p>
                  <p className="text-xs text-muted-foreground">Add statistics and utilization metrics</p>
                </div>
              </label>

              <label className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-muted/30 cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={includeBranding}
                  onChange={(e) => setIncludeBranding(e?.target?.checked)}
                  className="w-4 h-4 text-primary rounded focus:ring-2 focus:ring-primary"
                />
                <div>
                  <p className="text-sm font-medium text-foreground">Include Institutional Branding</p>
                  <p className="text-xs text-muted-foreground">Add logo and header information</p>
                </div>
              </label>
            </div>
          </div>

          <div className="bg-muted/50 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
              <Icon name="Info" size={16} />
              Export Preview
            </h4>
            <div className="space-y-1 text-xs text-muted-foreground">
              <p>Format: <span className="font-medium text-foreground">
                {exportFormats?.find(f => f?.id === selectedFormat)?.name}
              </span></p>
              <p>Include Analysis: <span className="font-medium text-foreground">
                {includeAnalysis ? 'Yes' : 'No'}
              </span></p>
              <p>Include Branding: <span className="font-medium text-foreground">
                {includeBranding ? 'Yes' : 'No'}
              </span></p>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={() => onExport(selectedFormat)}
              className="flex-1"
            >
              <Icon name="Download" size={16} className="mr-2" />
              Export Timetable
            </Button>
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;