import React from 'react';
import SignupForm from './components/SignupForm';
import Icon from '../../components/AppIcon';

const Signup = () => {
  return (
    <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-[var(--color-card)] rounded-2xl shadow-elevation p-8 border border-[var(--color-border)]">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-6">
              <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-primary">
                <Icon name="UserPlus" size={32} color="#FFFFFF" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-[var(--color-foreground)] mb-2">Create Student Account</h1>
            <p className="text-[var(--color-muted-foreground)] text-base">
              Use your institute email to create a student account.
            </p>
            <p className="text-xs text-[var(--color-muted-foreground)] mt-2">
              Student emails must end with <span className="font-semibold">@mitsgwl.ac.in</span>
            </p>
          </div>

          <SignupForm />
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-[var(--color-muted-foreground)]">
            &copy; {new Date()?.getFullYear()} AcademicScheduler. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
