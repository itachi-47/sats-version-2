import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ImportModal = ({ isOpen, onClose, onImport }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [importing, setImporting] = useState(false);
  const [importResults, setImportResults] = useState(null);

  const handleFileSelect = (e) => {
    const file = e?.target?.files?.[0];
    if (file && (file?.name?.endsWith('.xlsx') || file?.name?.endsWith('.xls'))) {
      setSelectedFile(file);
      setImportResults(null);
    } else {
      alert('Please select a valid Excel file (.xlsx or .xls)');
    }
  };

  const handleImport = async () => {
    if (!selectedFile) return;

    setImporting(true);
    
    // Simulate import process
    setTimeout(() => {
      const results = {
        total: 25,
        successful: 22,
        failed: 3,
        errors: [
          { row: 5, error: 'Duplicate room number: A-101' },
          { row: 12, error: 'Invalid capacity value' },
          { row: 18, error: 'Missing room type' }
        ]
      };
      
      setImportResults(results);
      setImporting(false);
      
      if (results?.successful > 0) {
        onImport(results);
      }
    }, 2000);
  };

  const handleClose = () => {
    setSelectedFile(null);
    setImportResults(null);
    onClose();
  };

  const downloadTemplate = () => {
    // In a real application, this would download an actual Excel template
    alert('Excel template download would start here');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-elevation max-w-2xl w-full">
        <div className="border-b border-border p-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-foreground">Import Rooms from Excel</h2>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-muted rounded-md transition-smooth"
            aria-label="Close modal"
          >
            <Icon name="X" size={20} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <div className="flex gap-3">
              <Icon name="Info" size={20} color="var(--color-accent)" />
              <div className="flex-1">
                <h3 className="font-medium text-foreground mb-2">Import Instructions</h3>
                <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                  <li>Download the Excel template to see the required format</li>
                  <li>Fill in room details: Room Number, Type, Capacity, Equipment</li>
                  <li>Ensure room numbers are unique</li>
                  <li>Valid room types: Classroom, Lab, Seminar</li>
                  <li>Capacity must be a positive number</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={downloadTemplate}
              iconName="Download"
              iconPosition="left"
            >
              Download Template
            </Button>
          </div>

          <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
            <input
              type="file"
              accept=".xlsx,.xls"
              onChange={handleFileSelect}
              className="hidden"
              id="file-upload"
            />
            <label htmlFor="file-upload" className="cursor-pointer">
              <Icon name="Upload" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
              <p className="text-foreground font-medium mb-2">
                {selectedFile ? selectedFile?.name : 'Click to select Excel file'}
              </p>
              <p className="text-sm text-muted-foreground">
                Supports .xlsx and .xls formats
              </p>
            </label>
          </div>

          {importResults && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-muted rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-foreground">{importResults?.total}</p>
                  <p className="text-sm text-muted-foreground">Total Rows</p>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-success">{importResults?.successful}</p>
                  <p className="text-sm text-muted-foreground">Successful</p>
                </div>
                <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-error">{importResults?.failed}</p>
                  <p className="text-sm text-muted-foreground">Failed</p>
                </div>
              </div>

              {importResults?.errors?.length > 0 && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                  <h3 className="font-medium text-foreground mb-3 flex items-center gap-2">
                    <Icon name="AlertCircle" size={18} color="var(--color-error)" />
                    Import Errors
                  </h3>
                  <div className="space-y-2">
                    {importResults?.errors?.map((error, index) => (
                      <p key={index} className="text-sm text-muted-foreground">
                        Row {error?.row}: {error?.error}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="flex items-center gap-3 pt-4 border-t border-border">
            <Button
              variant="default"
              onClick={handleImport}
              disabled={!selectedFile || importing}
              loading={importing}
              iconName="Upload"
              iconPosition="left"
              className="flex-1"
            >
              {importing ? 'Importing...' : 'Import Rooms'}
            </Button>
            <Button
              variant="outline"
              onClick={handleClose}
              disabled={importing}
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

export default ImportModal;