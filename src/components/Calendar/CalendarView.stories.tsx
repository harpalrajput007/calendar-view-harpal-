import type { Meta, StoryObj } from '@storybook/react';
import { CalendarView } from './CalendarView';
import { CalendarEvent } from './CalendarView.types';
import '@/styles/globals.css';

const sampleEvents: CalendarEvent[] = [
  {
    id: 'evt-1',
    title: 'Team Standup',
    description: 'Daily sync with the team',
    startDate: new Date(2024, 0, 15, 9, 0),
    endDate: new Date(2024, 0, 15, 9, 30),
    color: '#3b82f6',
    category: 'Meeting',
  },
  {
    id: 'evt-2',
    title: 'Design Review',
    description: 'Review new component designs',
    startDate: new Date(2024, 0, 15, 14, 0),
    endDate: new Date(2024, 0, 15, 15, 30),
    color: '#10b981',
    category: 'Design',
  },
  {
    id: 'evt-3',
    title: 'Client Presentation',
    startDate: new Date(2024, 0, 16, 10, 0),
    endDate: new Date(2024, 0, 16, 11, 30),
    color: '#f59e0b',
    category: 'Meeting',
  },
  {
    id: 'evt-4',
    title: 'Development Sprint',
    description: 'Sprint planning and task assignment',
    startDate: new Date(2024, 0, 17, 9, 0),
    endDate: new Date(2024, 0, 17, 17, 0),
    color: '#8b5cf6',
    category: 'Work',
  },
];

const generateManyEvents = (): CalendarEvent[] => {
  const events: CalendarEvent[] = [];
  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#06b6d4', '#f97316', '#84cc16'];
  const categories = ['Meeting', 'Work', 'Personal', 'Design', 'Development'];
  
  for (let i = 0; i < 25; i++) {
    const day = Math.floor(Math.random() * 28) + 1;
    const hour = Math.floor(Math.random() * 16) + 8;
    const duration = Math.floor(Math.random() * 3) + 1;
    
    events.push({
      id: `evt-${i + 5}`,
      title: `Event ${i + 1}`,
      description: `Description for event ${i + 1}`,
      startDate: new Date(2024, 0, day, hour, 0),
      endDate: new Date(2024, 0, day, hour + duration, 0),
      color: colors[i % colors.length],
      category: categories[i % categories.length],
    });
  }
  
  return events;
};

const meta: Meta<typeof CalendarView> = {
  title: 'Calendar/CalendarView',
  component: CalendarView,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'A fully interactive calendar component with month and week views, event management, and accessibility features.',
      },
    },
  },
  argTypes: {
    initialView: {
      control: { type: 'radio' },
      options: ['month', 'week'],
    },
    initialDate: {
      control: { type: 'date' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof CalendarView>;

export const Default: Story = {
  args: {
    events: sampleEvents,
    initialView: 'month',
    initialDate: new Date(2024, 0, 15),
    onEventAdd: (event) => console.log('Event added:', event),
    onEventUpdate: (id, updates) => console.log('Event updated:', id, updates),
    onEventDelete: (id) => console.log('Event deleted:', id),
  },
};

export const Empty: Story = {
  args: {
    events: [],
    initialView: 'month',
    initialDate: new Date(2024, 0, 15),
    onEventAdd: (event) => console.log('Event added:', event),
    onEventUpdate: (id, updates) => console.log('Event updated:', id, updates),
    onEventDelete: (id) => console.log('Event deleted:', id),
  },
};

export const WeekView: Story = {
  args: {
    events: sampleEvents,
    initialView: 'week',
    initialDate: new Date(2024, 0, 15),
    onEventAdd: (event) => console.log('Event added:', event),
    onEventUpdate: (id, updates) => console.log('Event updated:', id, updates),
    onEventDelete: (id) => console.log('Event deleted:', id),
  },
};

export const WithManyEvents: Story = {
  args: {
    events: [...sampleEvents, ...generateManyEvents()],
    initialView: 'month',
    initialDate: new Date(2024, 0, 15),
    onEventAdd: (event) => console.log('Event added:', event),
    onEventUpdate: (id, updates) => console.log('Event updated:', id, updates),
    onEventDelete: (id) => console.log('Event deleted:', id),
  },
};

export const InteractiveDemo: Story = {
  args: {
    events: sampleEvents,
    initialView: 'month',
    initialDate: new Date(2024, 0, 15),
    onEventAdd: (event) => console.log('Event added:', event),
    onEventUpdate: (id, updates) => console.log('Event updated:', id, updates),
    onEventDelete: (id) => console.log('Event deleted:', id),
  },
  parameters: {
    docs: {
      description: {
        story: 'Fully interactive calendar where you can create, edit, and delete events. Click on any day to create a new event, or click on existing events to edit them.',
      },
    },
  },
};

export const MobileView: Story = {
  args: {
    events: sampleEvents,
    initialView: 'month',
    initialDate: new Date(2024, 0, 15),
    onEventAdd: (event) => console.log('Event added:', event),
    onEventUpdate: (id, updates) => console.log('Event updated:', id, updates),
    onEventDelete: (id) => console.log('Event deleted:', id),
  },
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
    docs: {
      description: {
        story: 'Calendar optimized for mobile devices with responsive layout and touch-friendly interactions.',
      },
    },
  },
};

export const Accessibility: Story = {
  args: {
    events: sampleEvents,
    initialView: 'month',
    initialDate: new Date(2024, 0, 15),
    onEventAdd: (event) => console.log('Event added:', event),
    onEventUpdate: (id, updates) => console.log('Event updated:', id, updates),
    onEventDelete: (id) => console.log('Event deleted:', id),
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates keyboard navigation and accessibility features. Use Tab to navigate, Enter to select, Arrow keys to move between dates, and Escape to close modals.',
      },
    },
  },
};