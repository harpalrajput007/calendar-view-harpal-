import type { Meta, StoryObj } from '@storybook/react';
import { EventModal } from './EventModal';
import { CalendarEvent } from './CalendarView.types';
import '@/styles/globals.css';

const sampleEvent: CalendarEvent = {
  id: 'evt-1',
  title: 'Team Meeting',
  description: 'Weekly team sync meeting',
  startDate: new Date(2024, 0, 15, 9, 0),
  endDate: new Date(2024, 0, 15, 10, 0),
  color: '#3b82f6',
  category: 'Meeting',
};

const meta: Meta<typeof EventModal> = {
  title: 'Calendar/EventModal',
  component: EventModal,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof EventModal>;

export const CreateEvent: Story = {
  args: {
    isOpen: true,
    selectedDate: new Date(2024, 0, 15),
    onClose: () => console.log('Modal closed'),
    onSave: (event) => console.log('Event saved:', event),
  },
};

export const EditEvent: Story = {
  args: {
    isOpen: true,
    event: sampleEvent,
    onClose: () => console.log('Modal closed'),
    onSave: (event) => console.log('Event saved:', event),
    onDelete: (id) => console.log('Event deleted:', id),
  },
};

export const Closed: Story = {
  args: {
    isOpen: false,
    onClose: () => console.log('Modal closed'),
    onSave: (event) => console.log('Event saved:', event),
  },
};