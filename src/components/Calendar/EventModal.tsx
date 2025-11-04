import React, { useState, useEffect } from 'react';
import { Modal } from '@/components/primitives/Modal';
import { Button } from '@/components/primitives/Button';
import { EventModalProps, CalendarEvent } from './CalendarView.types';
import { validateEvent, getEventColors, getEventCategories, getDefaultEventColor } from '@/utils/event.utils';

export const EventModal: React.FC<EventModalProps> = ({
  isOpen,
  onClose,
  onSave,
  onDelete,
  event,
  selectedDate,
}) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startDate: '',
    startTime: '',
    endDate: '',
    endTime: '',
    color: getDefaultEventColor(),
    category: '',
  });
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    if (event) {
      const startDate = new Date(event.startDate);
      const endDate = new Date(event.endDate);
      
      setFormData({
        title: event.title,
        description: event.description || '',
        startDate: startDate.toISOString().split('T')[0],
        startTime: startDate.toTimeString().slice(0, 5),
        endDate: endDate.toISOString().split('T')[0],
        endTime: endDate.toTimeString().slice(0, 5),
        color: event.color || getDefaultEventColor(),
        category: event.category || '',
      });
    } else if (selectedDate) {
      const date = selectedDate.toISOString().split('T')[0];
      const now = new Date();
      const currentTime = now.toTimeString().slice(0, 5);
      const endTime = new Date(now.getTime() + 60 * 60 * 1000).toTimeString().slice(0, 5);
      
      setFormData({
        title: '',
        description: '',
        startDate: date,
        startTime: currentTime,
        endDate: date,
        endTime: endTime,
        color: getDefaultEventColor(),
        category: '',
      });
    }
  }, [event, selectedDate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const startDateTime = new Date(`${formData.startDate}T${formData.startTime}`);
    const endDateTime = new Date(`${formData.endDate}T${formData.endTime}`);
    
    const eventData: Partial<CalendarEvent> = {
      title: formData.title.trim(),
      description: formData.description.trim() || undefined,
      startDate: startDateTime,
      endDate: endDateTime,
      color: formData.color,
      category: formData.category || undefined,
    };

    const validationErrors = validateEvent(eventData);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    const completeEvent: CalendarEvent = {
      id: event?.id || '',
      ...eventData as Required<Pick<CalendarEvent, 'title' | 'startDate' | 'endDate'>>,
      description: eventData.description,
      color: eventData.color,
      category: eventData.category,
    };

    onSave(completeEvent);
    onClose();
    setErrors([]);
  };

  const handleDelete = () => {
    if (event && onDelete) {
      onDelete(event.id);
      onClose();
    }
  };

  const colorOptions = getEventColors();
  const categoryOptions = getEventCategories().map(cat => ({ value: cat, label: cat }));

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={event ? 'Edit Event' : 'Create Event'}
    >
      <form onSubmit={handleSubmit}>
        {errors.length > 0 && (
          <div className="error-message">
            <ul className="error-list">
              {errors.map((error, index) => (
                <li key={index}>• {error}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="form-group">
          <label htmlFor="title" className="form-label">
            Title *
          </label>
          <input
            id="title"
            type="text"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            className="form-input"
            maxLength={100}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description" className="form-label">
            Description
          </label>
          <textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            className="form-textarea"
            rows={3}
            maxLength={500}
          />
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="startDate" className="form-label">
              Start Date *
            </label>
            <input
              id="startDate"
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="startTime" className="form-label">
              Start Time *
            </label>
            <input
              id="startTime"
              type="time"
              value={formData.startTime}
              onChange={(e) => setFormData(prev => ({ ...prev, startTime: e.target.value }))}
              className="form-input"
              required
            />
          </div>
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="endDate" className="form-label">
              End Date *
            </label>
            <input
              id="endDate"
              type="date"
              value={formData.endDate}
              onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="endTime" className="form-label">
              End Time *
            </label>
            <input
              id="endTime"
              type="time"
              value={formData.endTime}
              onChange={(e) => setFormData(prev => ({ ...prev, endTime: e.target.value }))}
              className="form-input"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">
            Color
          </label>
          <div className="color-picker">
            {colorOptions.map((color) => (
              <button
                key={color}
                type="button"
                className={`color-option ${formData.color === color ? 'selected' : ''}`}
                style={{ backgroundColor: color }}
                onClick={() => setFormData(prev => ({ ...prev, color }))}
                aria-label={`Select color ${color}`}
              />
            ))}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="category" className="form-label">
            Category
          </label>
          <select
            id="category"
            value={formData.category}
            onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
            className="form-select"
          >
            <option value="">Select a category</option>
            {categoryOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-actions">
          <div>
            {event && onDelete && (
              <Button
                type="button"
                variant="danger"
                onClick={handleDelete}
              >
                Delete Event
              </Button>
            )}
          </div>
          <div className="form-actions-right">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button type="submit">
              {event ? 'Update Event' : 'Create Event'}
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
};