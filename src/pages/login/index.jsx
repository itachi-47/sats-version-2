import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginHeader from './componets/LoginHeader';
import LoginForm from './componets/LoginForm';
import SecurityBadges from './componets/SecurityBadges';
import { clearLocalAuth, fetchMe } from '../../lib/auth';

const Login = () => {
  const navigate = useNavigate();
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const user = await fetchMe();
        if (!mounted || !user) return;

        localStorage.setItem('userRole', user.role);
        localStorage.setItem('userName', user.name);

        if (user.role === 'admin') {
          navigate('/admin-dashboard');
        } else if (user.role === 'faculty') {
          navigate('/faculty-dashboard');
        } else {
          navigate('/student-dashboard');
        }
      } catch (_) {
        // Not logged in (or API server not running). Ensure local stale auth doesn't auto-redirect.
        clearLocalAuth();
      } finally {
        if (mounted) setCheckingSession(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [navigate]);

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center p-4">
        <div className="text-sm text-[var(--color-muted-foreground)]">Checking session...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-[var(--color-card)] rounded-2xl shadow-elevation p-8 border border-[var(--color-border)]">
          <LoginHeader />
          <LoginForm />
          <SecurityBadges />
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

export default Login;