import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { login as apiLogin } from '../../../lib/auth';

const STAFF_DOMAIN = 'mitsgwalior.in';
const STUDENT_DOMAIN = 'mitsgwl.ac.in';

function isAllowedInstituteEmail(email) {
  const e = String(email || '').trim().toLowerCase();
  return e.endsWith(`@${STAFF_DOMAIN}`) || e.endsWith(`@${STUDENT_DOMAIN}`);
}

const LoginForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    } else if (!isAllowedInstituteEmail(formData?.email)) {
      newErrors.email = `Use your institute email (@${STAFF_DOMAIN} or @${STUDENT_DOMAIN})`;
    }

    if (!formData?.password?.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData?.password?.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      const user = await apiLogin({ email: formData.email, password: formData.password });

      localStorage.setItem('userRole', user.role);
      localStorage.setItem('userName', user.name);

      if (user.role === 'admin') {
        navigate('/admin-dashboard');
      } else if (user.role === 'faculty') {
        navigate('/faculty-dashboard');
      } else {
        navigate('/student-dashboard');
      }
    } catch (err) {
      setErrors({
        password: 'Invalid credentials. Seeded: admin@mitsgwalior.in/Admin@2025, faculty@mitsgwalior.in/Faculty@2025, student@mitsgwl.ac.in/Student@2025'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-6">
      <Input
        type="email"
        name="email"
        label="Institute Email"
        placeholder={`you@${STUDENT_DOMAIN}`}
        value={formData?.email}
        onChange={handleInputChange}
        error={errors?.email}
        required
        disabled={isLoading}
      />
      <Input
        type="password"
        name="password"
        label="Password"
        placeholder="Enter your password"
        value={formData?.password}
        onChange={handleInputChange}
        error={errors?.password}
        required
        disabled={isLoading}
      />
      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            className="w-4 h-4 rounded border-[var(--color-border)] text-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-ring)]"
          />
          <span className="text-[var(--color-muted-foreground)]">Remember me</span>
        </label>
        <button
          type="button"
          className="text-[var(--color-primary)] hover:underline font-medium"
        >
          Forgot password?
        </button>
      </div>
      <Button
        type="submit"
        variant="default"
        size="lg"
        fullWidth
        loading={isLoading}
        iconName="LogIn"
        iconPosition="right"
      >
        Sign In
      </Button>

      <div className="text-center text-sm text-[var(--color-muted-foreground)]">
        New student?{' '}
        <Link to="/signup" className="text-[var(--color-primary)] hover:underline font-medium">
          Create an account
        </Link>
      </div>
    </form>
  );
};

export default LoginForm;