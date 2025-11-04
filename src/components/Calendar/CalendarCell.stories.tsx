import type { Meta, StoryObj } from '@storybook/react';
import { CalendarCell } from './CalendarCell';
import { CalendarEvent } from './CalendarView.types';
import '@/styles/globals.css';

const sampleEvents: CalendarEvent[] = [
  {
    id: 'evt-1',
    title: 'Meeting',
    startDate: new Date(2024, 0, 15, 9, 0),
    endDate: new Date(2024, 0, 15, 10, 0),
    color: '#3b82f6',
  },
  {
    id: 'evt-2',
    title: 'Design Review',
    startDate: new Date(2024, 0, 15, 14, 0),
    endDate: new Date(2024, 0, 15, 15, 0),
    color: '#10b981',
  },
];

const meta: Meta<typeof CalendarCell> = {
  title: 'Calendar/CalendarCell',
  component: CalendarCell,
  decorators: [
    (Story) => (
      <div style={{ width: '200px', height: '150px', border: '1px solid #ccc' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CalendarCell>;

export const Default: Story = {
  args: {
    date: new Date(2024, 0, 15),
    events: [],
    isToday: false,
    isSelected: false,
    isCurrentMonth: true,
    onClick: (date) => console.log('Date clicked:', date),
    onEventClick: (event) => console.log('Event clicked:', event),
  },
};

export const Today: Story = {
  args: {
    date: new Date(),
    events: [],
    isToday: true,
    isSelected: false,
    isCurrentMonth: true,
    onClick: (date) => console.log('Date clicked:', date),
    onEventClick: (event) => console.log('Event clicked:', event),
  },
};

export const WithEvents: Story = {
  args: {
    date: new Date(2024, 0, 15),
    events: sampleEvents,
    isToday: false,
    isSelected: false,
    isCurrentMonth: true,
    onClick: (date) => console.log('Date clicked:', date),
    onEventClick: (event) => console.log('Event clicked:', event),
  },
};

export const Selected: Story = {
  args: {
    date: new Date(2024, 0, 15),
    events: sampleEvents,
    isToday: false,
    isSelected: true,
    isCurrentMonth: true,
    onClick: (date) => console.log('Date clicked:', date),
    onEventClick: (event) => console.log('Event clicked:', event),
  },
};

export const OtherMonth: Story = {
  args: {
    date: new Date(2024, 0, 31),
    events: [],
    isToday: false,
    isSelected: false,
    isCurrentMonth: false,
    onClick: (date) => console.log('Date clicked:', date),
    onEventClick: (event) => console.log('Event clicked:', event),
  },
};