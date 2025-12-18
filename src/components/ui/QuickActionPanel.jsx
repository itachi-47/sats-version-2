import React from 'react';
import Button from './Button';

const QuickActionPanel = ({ actions = [], className = '' }) => {
  if (!actions || actions?.length === 0) {
    return null;
  }

  return (
    <div className={`quick-action-panel ${className}`}>
      {actions?.map((action, index) => (
        <Button
          key={index}
          variant={action?.variant || 'default'}
          size={action?.size || 'default'}
          onClick={action?.onClick}
          disabled={action?.disabled}
          loading={action?.loading}
          iconName={action?.icon}
          iconPosition={action?.iconPosition || 'left'}
          className="quick-action-button"
        >
          {action?.label}
        </Button>
      ))}
    </div>
  );
};

export default QuickActionPanel;