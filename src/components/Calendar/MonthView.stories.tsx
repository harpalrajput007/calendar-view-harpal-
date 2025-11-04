import type { Meta, StoryObj } from '@storybook/react';
import { MonthView } from './MonthView';
import { CalendarEvent } from './CalendarView.types';
import '@/styles/globals.css';

const sampleEvents: CalendarEvent[] = [
  {
    id: 'evt-1',
    title: 'Team Meeting',
    startDate: new Date(2024, 0, 15, 9, 0),
    endDate: new Date(2024, 0, 15, 10, 0),
    color: '#3b82f6',
  },
  {
    id: 'evt-2',
    title: 'Design Review',
    startDate: new Date(2024, 0, 16, 14, 0),
    endDate: new Date(2024, 0, 16, 15, 0),
    color: '#10b981',
  },
];

const meta: Meta<typeof MonthView> = {
  title: 'Calendar/MonthView',
  component: MonthView,
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof MonthView>;

export const Default: Story = {
  args: {
    currentDate: new Date(2024, 0, 15),
    events: sampleEvents,
    selectedDate: null,
    onDateClick: (date) => console.log('Date clicked:', date),
    onEventClick: (event) => console.log('Event clicked:', event),
  },
};

export const Empty: Story = {
  args: {
    currentDate: new Date(2024, 0, 15),
    events: [],
    selectedDate: null,
    onDateClick: (date) => console.log('Date clicked:', date),
    onEventClick: (event) => console.log('Event clicked:', event),
  },
};

export const WithSelectedDate: Story = {
  args: {
    currentDate: new Date(2024, 0, 15),
    events: sampleEvents,
    selectedDate: new Date(2024, 0, 15),
    onDateClick: (date) => console.log('Date clicked:', date),
    onEventClick: (event) => console.log('Event clicked:', event),
  },
};