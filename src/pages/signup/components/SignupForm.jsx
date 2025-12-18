import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import apiClient from '../../../lib/apiClient';
import { login as apiLogin } from '../../../lib/auth';

const STUDENT_DOMAIN = 'mitsgwl.ac.in';

function isStudentEmail(email) {
  return String(email || '').trim().toLowerCase().endsWith(`@${STUDENT_DOMAIN}`);
}

const SignupForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const next = {};

    if (!formData.name.trim()) next.name = 'Name is required';

    if (!formData.email.trim()) {
      next.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      next.email = 'Please enter a valid email address';
    } else if (!isStudentEmail(formData.email)) {
      next.email = `Student email must end with @${STUDENT_DOMAIN}`;
    }

    if (!formData.password.trim()) {
      next.password = 'Password is required';
    } else if (formData.password.length < 8) {
      next.password = 'Password must be at least 8 characters';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      await apiClient.post('/auth/register', {
        name: formData.name,
        email: formData.email,
        password: formData.password
      });

      const user = await apiLogin({ email: formData.email, password: formData.password });
      localStorage.setItem('userRole', user.role);
      localStorage.setItem('userName', user.name);

      navigate('/student-dashboard');
    } catch (err) {
      setErrors({
        password: 'Signup failed. If your email already exists, please sign in instead.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-6">
      <Input
        type="text"
        name="name"
        label="Full Name"
        placeholder="Enter your full name"
        value={formData.name}
        onChange={handleInputChange}
        error={errors.name}
        required
        disabled={isLoading}
      />
      <Input
        type="email"
        name="email"
        label="Student Email"
        placeholder={`yourname@${STUDENT_DOMAIN}`}
        value={formData.email}
        onChange={handleInputChange}
        error={errors.email}
        required
        disabled={isLoading}
      />
      <Input
        type="password"
        name="password"
        label="Password"
        placeholder="Create a strong password"
        value={formData.password}
        onChange={handleInputChange}
        error={errors.password}
        required
        disabled={isLoading}
      />

      <Button
        type="submit"
        variant="default"
        size="lg"
        fullWidth
        loading={isLoading}
        iconName="UserPlus"
        iconPosition="right"
      >
        Create Account
      </Button>

      <div className="text-center text-sm text-[var(--color-muted-foreground)]">
        Already have an account?{' '}
        <Link to="/login" className="text-[var(--color-primary)] hover:underline font-medium">
          Sign in
        </Link>
      </div>
    </form>
  );
};

export default SignupForm;
