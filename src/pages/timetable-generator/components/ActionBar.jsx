import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ActionBar = ({ 
  onSave, 
  onExport, 
  onClear, 
  hasUnsavedChanges,
  isSaving,
  conflictCount 
}) => {
  return (
    <div className="bg-card border border-border rounded-lg shadow-sm p-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-success/10">
            <Icon name="Save" size={20} color="var(--color-success)" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Timetable Actions</h3>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              {hasUnsavedChanges && (
                <>
                  <Icon name="AlertCircle" size={12} color="var(--color-warning)" />
                  <span className="text-warning">Unsaved changes</span>
                </>
              )}
              {conflictCount > 0 && (
                <>
                  <span>•</span>
                  <Icon name="AlertTriangle" size={12} color="var(--color-error)" />
                  <span className="text-error">{conflictCount} conflict{conflictCount > 1 ? 's' : ''}</span>
                </>
              )}
              {!hasUnsavedChanges && conflictCount === 0 && (
                <>
                  <Icon name="CheckCircle2" size={12} color="var(--color-success)" />
                  <span className="text-success">All changes saved</span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          <Button
            variant="default"
            size="default"
            onClick={onSave}
            loading={isSaving}
            disabled={!hasUnsavedChanges || conflictCount > 0 || isSaving}
            iconName="Save"
            iconPosition="left"
          >
            Save Timetable
          </Button>
          
          <Button
            variant="outline"
            size="default"
            onClick={onExport}
            iconName="Download"
            iconPosition="left"
          >
            Export
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={onClear}
            iconName="Trash2"
            iconSize={20}
            aria-label="Clear timetable"
          />
        </div>
      </div>

      {conflictCount > 0 && (
        <div className="mt-4 p-3 bg-error/10 border border-error rounded-md">
          <div className="flex items-start gap-2">
            <Icon name="AlertTriangle" size={16} color="var(--color-error)" className="flex-shrink-0 mt-0.5" />
            <p className="text-xs text-foreground">
              Please resolve all conflicts before saving the timetable. Check the conflict panel below for details and suggestions.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActionBar;