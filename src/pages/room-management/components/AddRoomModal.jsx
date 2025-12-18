import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const AddRoomModal = ({ isOpen, onClose, onSave, editRoom = null }) => {
  const [formData, setFormData] = useState({
    roomNumber: '',
    capacity: '',
    type: 'Classroom',
    equipment: []
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editRoom) {
      setFormData({
        roomNumber: editRoom?.roomNumber,
        capacity: editRoom?.capacity?.toString(),
        type: editRoom?.type,
        equipment: editRoom?.equipment || []
      });
    } else {
      setFormData({
        roomNumber: '',
        capacity: '',
        type: 'Classroom',
        equipment: []
      });
    }
    setErrors({});
  }, [editRoom, isOpen]);

  const roomTypeOptions = [
    { value: 'Classroom', label: 'Classroom' },
    { value: 'Lab', label: 'Lab' },
    { value: 'Seminar', label: 'Seminar' }
  ];

  const equipmentOptions = [
    'Projector',
    'Whiteboard',
    'Smart Board',
    'Audio System',
    'Air Conditioning',
    'Computers',
    'Lab Equipment',
    'Video Conferencing'
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleEquipmentToggle = (equipment) => {
    setFormData(prev => ({
      ...prev,
      equipment: prev?.equipment?.includes(equipment)
        ? prev?.equipment?.filter(e => e !== equipment)
        : [...prev?.equipment, equipment]
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.roomNumber?.trim()) {
      newErrors.roomNumber = 'Room number is required';
    }

    if (!formData?.capacity || parseInt(formData?.capacity) <= 0) {
      newErrors.capacity = 'Valid capacity is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      onSave({
        ...formData,
        capacity: parseInt(formData?.capacity)
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-elevation max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-border p-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-foreground">
            {editRoom ? 'Edit Room' : 'Add New Room'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-md transition-smooth"
            aria-label="Close modal"
          >
            <Icon name="X" size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Room Number"
              type="text"
              placeholder="e.g., A-101"
              value={formData?.roomNumber}
              onChange={(e) => handleInputChange('roomNumber', e?.target?.value)}
              error={errors?.roomNumber}
              required
            />

            <Input
              label="Capacity"
              type="number"
              placeholder="e.g., 60"
              value={formData?.capacity}
              onChange={(e) => handleInputChange('capacity', e?.target?.value)}
              error={errors?.capacity}
              min="1"
              required
            />
          </div>

          <Select
            label="Room Type"
            options={roomTypeOptions}
            value={formData?.type}
            onChange={(value) => handleInputChange('type', value)}
            required
          />

          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              Equipment & Facilities
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {equipmentOptions?.map((equipment) => (
                <Checkbox
                  key={equipment}
                  label={equipment}
                  checked={formData?.equipment?.includes(equipment)}
                  onChange={() => handleEquipmentToggle(equipment)}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-border">
            <Button
              type="submit"
              variant="default"
              iconName="Save"
              iconPosition="left"
              className="flex-1"
            >
              {editRoom ? 'Update Room' : 'Add Room'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddRoomModal;