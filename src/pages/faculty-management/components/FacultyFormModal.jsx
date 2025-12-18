import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const FacultyFormModal = ({ isOpen, onClose, onSubmit, editingFaculty, existingIds }) => {
  const [formData, setFormData] = useState({
    facultyId: '',
    name: '',
    department: '',
    designation: '',
    email: '',
    phone: '',
    subjects: [],
    currentHours: 0,
    maxHours: 18,
    status: 'Active'
  });

  const [errors, setErrors] = useState({});
  const [subjectInput, setSubjectInput] = useState('');

  useEffect(() => {
    if (editingFaculty) {
      setFormData(editingFaculty);
    } else {
      setFormData({
        facultyId: '',
        name: '',
        department: '',
        designation: '',
        email: '',
        phone: '',
        subjects: [],
        currentHours: 0,
        maxHours: 18,
        status: 'Active'
      });
    }
    setErrors({});
  }, [editingFaculty, isOpen]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleAddSubject = () => {
    if (subjectInput?.trim()) {
      setFormData(prev => ({
        ...prev,
        subjects: [...(prev?.subjects || []), subjectInput?.trim()]
      }));
      setSubjectInput('');
    }
  };

  const handleRemoveSubject = (index) => {
    setFormData(prev => ({
      ...prev,
      subjects: prev?.subjects?.filter((_, i) => i !== index)
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.facultyId?.trim()) {
      newErrors.facultyId = 'Faculty ID is required';
    } else if (!editingFaculty && existingIds?.includes(formData?.facultyId)) {
      newErrors.facultyId = 'Faculty ID already exists';
    }

    if (!formData?.name?.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData?.department) {
      newErrors.department = 'Department is required';
    }

    if (!formData?.designation) {
      newErrors.designation = 'Designation is required';
    }

    if (!formData?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData?.phone?.trim()) {
      newErrors.phone = 'Phone is required';
    }

    if (formData?.maxHours < 1 || formData?.maxHours > 40) {
      newErrors.maxHours = 'Max hours must be between 1 and 40';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">
            {editingFaculty ? 'Edit Faculty' : 'Add New Faculty'}
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-accent rounded transition-colors"
          >
            <Icon name="X" size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Faculty ID <span className="text-destructive">*</span>
              </label>
              <Input
                type="text"
                value={formData?.facultyId}
                onChange={(e) => handleInputChange('facultyId', e?.target?.value)}
                placeholder="FAC001"
                disabled={!!editingFaculty}
                error={errors?.facultyId}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Full Name <span className="text-destructive">*</span>
              </label>
              <Input
                type="text"
                value={formData?.name}
                onChange={(e) => handleInputChange('name', e?.target?.value)}
                placeholder="Dr. John Doe"
                error={errors?.name}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Department <span className="text-destructive">*</span>
              </label>
              <Select
                value={formData?.department}
                onValueChange={(value) => handleInputChange('department', value)}
              >
                <option value="">Select Department</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Information Technology">Information Technology</option>
                <option value="Electronics">Electronics</option>
                <option value="Mechanical">Mechanical</option>
              </Select>
              {errors?.department && (
                <p className="text-xs text-destructive mt-1">{errors?.department}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Designation <span className="text-destructive">*</span>
              </label>
              <Select
                value={formData?.designation}
                onValueChange={(value) => handleInputChange('designation', value)}
              >
                <option value="">Select Designation</option>
                <option value="Professor">Professor</option>
                <option value="Associate Professor">Associate Professor</option>
                <option value="Assistant Professor">Assistant Professor</option>
                <option value="Lecturer">Lecturer</option>
              </Select>
              {errors?.designation && (
                <p className="text-xs text-destructive mt-1">{errors?.designation}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Email <span className="text-destructive">*</span>
              </label>
              <Input
                type="email"
                value={formData?.email}
                onChange={(e) => handleInputChange('email', e?.target?.value)}
                placeholder="john.doe@academic.edu"
                error={errors?.email}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Phone <span className="text-destructive">*</span>
              </label>
              <Input
                type="tel"
                value={formData?.phone}
                onChange={(e) => handleInputChange('phone', e?.target?.value)}
                placeholder="+1-555-0100"
                error={errors?.phone}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Subject Specializations
            </label>
            <div className="flex gap-2 mb-2">
              <Input
                type="text"
                value={subjectInput}
                onChange={(e) => setSubjectInput(e?.target?.value)}
                placeholder="Enter subject name"
                onKeyPress={(e) => e?.key === 'Enter' && (e?.preventDefault(), handleAddSubject())}
              />
              <Button type="button" onClick={handleAddSubject} variant="outline">
                <Icon name="Plus" size={16} />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData?.subjects?.map((subject, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm flex items-center gap-2"
                >
                  {subject}
                  <button
                    type="button"
                    onClick={() => handleRemoveSubject(index)}
                    className="hover:text-destructive transition-colors"
                  >
                    <Icon name="X" size={14} />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Maximum Weekly Hours <span className="text-destructive">*</span>
              </label>
              <Input
                type="number"
                value={formData?.maxHours}
                onChange={(e) => handleInputChange('maxHours', parseInt(e?.target?.value) || 0)}
                min="1"
                max="40"
                error={errors?.maxHours}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Status <span className="text-destructive">*</span>
              </label>
              <Select
                value={formData?.status}
                onValueChange={(value) => handleInputChange('status', value)}
              >
                <option value="Active">Active</option>
                <option value="On Leave">On Leave</option>
                <option value="Inactive">Inactive</option>
              </Select>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1">
              <Icon name="Save" size={16} className="mr-2" />
              {editingFaculty ? 'Update Faculty' : 'Add Faculty'}
            </Button>
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FacultyFormModal;