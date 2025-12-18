import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DeleteConfirmationModal = ({ isOpen, onClose, onConfirm, facultyName }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-xl max-w-md w-full">
        <div className="p-6">
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-destructive/10 mx-auto mb-4">
            <Icon name="AlertTriangle" size={24} className="text-destructive" />
          </div>
          
          <h2 className="text-xl font-semibold text-foreground text-center mb-2">
            Delete Faculty Member
          </h2>
          
          <p className="text-sm text-muted-foreground text-center mb-6">
            Are you sure you want to delete <span className="font-medium text-foreground">{facultyName}</span>? 
            This action cannot be undone and will remove all associated data.
          </p>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={onConfirm}
              className="flex-1 bg-destructive hover:bg-destructive/90 text-destructive-foreground"
            >
              <Icon name="Trash2" size={16} className="mr-2" />
              Delete
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;