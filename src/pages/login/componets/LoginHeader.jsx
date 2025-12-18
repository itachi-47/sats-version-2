import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginHeader = () => {
  return (
    <div className="text-center mb-8">
      <div className="flex items-center justify-center mb-6">
        <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-primary">
          <Icon name="GraduationCap" size={32} color="#FFFFFF" />
        </div>
      </div>
      <h1 className="text-3xl font-bold text-[var(--color-foreground)] mb-2">Academic Scheduler</h1>
      <p className="text-[var(--color-muted-foreground)] text-base">
        Sign in using your institute email.
      </p>
      <p className="text-xs text-[var(--color-muted-foreground)] mt-2">
        Staff: <span className="font-semibold">@mitsgwalior.in</span> • Students: <span className="font-semibold">@mitsgwl.ac.in</span>
      </p>
    </div>
  );
};

export default LoginHeader;