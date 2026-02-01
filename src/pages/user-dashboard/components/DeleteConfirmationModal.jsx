import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DeleteConfirmationModal = ({ isOpen, resumeTitle, onConfirm, onCancel }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onCancel}
      />
      
      <div className="relative bg-card rounded-lg shadow-warm-xl max-w-md w-full p-6 md:p-8">
        <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-error/10 flex items-center justify-center mx-auto mb-4">
          <Icon name="AlertTriangle" size={24} color="var(--color-error)" />
        </div>

        <h3 className="font-heading font-semibold text-xl md:text-2xl text-foreground text-center mb-3">
          Delete Resume?
        </h3>

        <p className="text-sm md:text-base text-muted-foreground font-caption text-center mb-6">
          Are you sure you want to delete <span className="font-semibold text-foreground">"{resumeTitle}"</span>? This action cannot be undone.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="outline"
            onClick={onCancel}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={onConfirm}
            iconName="Trash2"
            iconPosition="left"
            className="flex-1"
          >
            Delete Resume
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;