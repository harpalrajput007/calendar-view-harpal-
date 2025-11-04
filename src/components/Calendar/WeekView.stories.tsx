import type { Meta, StoryObj } from '@storybook/react';
import { WeekView } from './WeekView';
import { CalendarEvent } from './CalendarView.types';
import '@/styles/globals.css';

const sampleEvents: CalendarEvent[] = [
  {
    id: 'evt-1',
    title: 'Morning Standup',
    startDate: new Date(2024, 0, 15, 9, 0),
    endDate: new Date(2024, 0, 15, 9, 30),
    color: '#3b82f6',
  },
  {
    id: 'evt-2',
    title: 'Design Session',
    startDate: new Date(2024, 0, 15, 14, 0),
    endDate: new Date(2024, 0, 15, 16, 0),
    color: '#10b981',
  },
  {
    id: 'evt-3',
    title: 'Client Call',
    startDate: new Date(2024, 0, 16, 10, 0),
    endDate: new Date(2024, 0, 16, 11, 0),
    color: '#f59e0b',
  },
];

const meta: Meta<typeof WeekView> = {
  title: 'Calendar/WeekView',
  component: WeekView,
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof WeekView>;

export const Default: Story = {
  args: {
    currentDate: new Date(2024, 0, 15),
    events: sampleEvents,
    onDateClick: (date) => console.log('Date clicked:', date),
    onEventClick: (event) => console.log('Event clicked:', event),
  },
};

export const Empty: Story = {
  args: {
    currentDate: new Date(2024, 0, 15),
    events: [],
    onDateClick: (date) => console.log('Date clicked:', date),
    onEventClick: (event) => console.log('Event clicked:', event),
  },
};

export const BusyWeek: Story = {
  args: {
    currentDate: new Date(2024, 0, 15),
    events: [
      ...sampleEvents,
      {
        id: 'evt-4',
        title: 'All Day Workshop',
        startDate: new Date(2024, 0, 17, 9, 0),
        endDate: new Date(2024, 0, 17, 17, 0),
        color: '#8b5cf6',
      },
    ],
    onDateClick: (date) => console.log('Date clicked:', date),
    onEventClick: (event) => console.log('Event clicked:', event),
  },
};