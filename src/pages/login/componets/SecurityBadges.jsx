import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityBadges = () => {
  const badges = [
    {
      icon: 'Shield',
      text: 'SSL Encrypted'
    },
    {
      icon: 'Lock',
      text: 'Secure Authentication'
    },
    {
      icon: 'CheckCircle2',
      text: 'FERPA Compliant'
    }
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-6 mt-8 pt-6 border-t border-[var(--color-border)]">
      {badges?.map((badge, index) => (
        <div key={index} className="flex items-center gap-2">
          <Icon
            name={badge?.icon}
            size={16}
            color="var(--color-success)"
          />
          <span className="text-xs font-medium text-[var(--color-muted-foreground)]">
            {badge?.text}
          </span>
        </div>
      ))}
    </div>
  );
};

export default SecurityBadges;