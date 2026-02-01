import React from 'react';

import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const BulkActionsBar = ({ 
  selectedCount, 
  totalCount, 
  onSelectAll, 
  onDeselectAll, 
  onBulkDelete, 
  onBulkDownload,
  allSelected 
}) => {
  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 lg:sticky lg:top-20 z-[100] bg-card border-t lg:border border-border px-4 py-3 shadow-warm-lg lg:rounded-lg lg:mb-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-4">
          <Checkbox
            checked={allSelected}
            onChange={allSelected ? onDeselectAll : onSelectAll}
            label={`${selectedCount} of ${totalCount} selected`}
          />
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onBulkDownload}
            iconName="Download"
            iconPosition="left"
          >
            Download
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={onBulkDelete}
            iconName="Trash2"
            iconPosition="left"
          >
            Delete
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onDeselectAll}
            iconName="X"
          >
            Clear
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BulkActionsBar;