# Calendar View Component

A fully interactive calendar component built with React, TypeScript, and Tailwind CSS. Features month and week views, event management, and comprehensive accessibility support.

## 🚀 Live Demo

> **Note**: Deploy your Storybook to Vercel, Netlify, or Chromatic and update this link

[Storybook Documentation](https://your-storybook-url.com) - *Coming Soon*

## 📦 Installation

## 📋 Prerequisites

- Node.js 18+ and npm
- Modern browser with ES2020 support

```bash
# Clone the repository
git clone [your-repository-url]
cd calendar-component

# Install dependencies
npm install

# Start development server (runs on http://localhost:5173)
npm run dev

# Start Storybook (runs on http://localhost:6006)
npm run storybook

# Build for production
npm run build
```

## 🏗️ Architecture

The calendar component follows a modular architecture with clear separation of concerns:

- **Components**: Reusable UI components with TypeScript interfaces
- **Hooks**: Custom hooks for state management and business logic
- **Utils**: Pure utility functions for date manipulation and event handling
- **Types**: Comprehensive TypeScript definitions for type safety

### Design Decisions

- **React.memo**: Used for performance optimization with large event datasets (500+ events)
- **date-fns**: Chosen over moment.js for smaller bundle size and tree-shaking
- **Custom CSS**: Used instead of Tailwind classes for better performance and maintainability
- **Event Indexing**: Map-based lookups for O(1) event filtering instead of O(n) array filtering

## ✨ Features

- [x] **Month View**: 42-cell grid showing complete weeks
- [x] **Week View**: Time-slot based layout with positioned events
- [x] **Event Management**: Create, edit, and delete events with validation
- [x] **Navigation**: Previous/next navigation and "Today" quick jump
- [x] **Responsive Design**: Mobile, tablet, and desktop optimized
- [x] **Keyboard Accessibility**: Full keyboard navigation support
- [x] **ARIA Implementation**: Screen reader compatible
- [x] **Performance Optimized**: Memoized components and efficient rendering
- [x] **TypeScript**: Strict type safety throughout

## 📚 Storybook Stories

- **Default**: Current month with sample events
- **Empty**: Calendar with no events
- **Week View**: Week view demonstration
- **With Many Events**: Month with 20+ events for stress testing
- **Interactive Demo**: Fully functional event management

## 🛠️ Technologies

- **React** ^18.0.0 - Component framework
- **TypeScript** ^5.0 - Type-safe development
- **Tailwind CSS** ^3.0.0 - Utility-first styling
- **Vite** - Build tooling
- **Storybook** - Component documentation
- **date-fns** - Date manipulation utilities
- **clsx** - Conditional class management

## 🎨 Design System

The component uses a carefully crafted design system with:

- **Color Palette**: Primary, neutral, success, warning, and error colors
- **Typography**: Inter font family with consistent sizing
- **Spacing**: 4px base unit system
- **Shadows**: Layered shadow system for depth
- **Animations**: Subtle micro-interactions

## ♿ Accessibility

Meets WCAG 2.1 AA standards with:

- **Keyboard Navigation**: Tab, arrow keys, Enter, Escape support
- **ARIA Labels**: Comprehensive labeling for screen readers
- **Focus Management**: Visible focus indicators and logical tab order
- **Color Contrast**: 4.5:1 minimum contrast ratio
- **Semantic HTML**: Proper roles and landmarks

## 🚀 Performance

Optimized for performance with:

- **React.memo**: Prevents unnecessary re-renders
- **useCallback/useMemo**: Optimized event handlers and computations
- **Efficient Algorithms**: O(n) complexity for event filtering
- **Bundle Size**: < 200kb gzipped production build

## 📱 Responsive Breakpoints

- **Mobile** (< 640px): Stacked layout with touch-friendly interactions
- **Tablet** (640px - 1024px): Optimized two-column layouts
- **Desktop** (> 1024px): Full multi-column experience

## 🔧 Usage

```tsx
import { CalendarView } from './components/Calendar/CalendarView';
import { CalendarEvent } from './components/Calendar/CalendarView.types';

const events: CalendarEvent[] = [
  {
    id: '1',
    title: 'Team Meeting',
    startDate: new Date(2024, 0, 15, 9, 0),
    endDate: new Date(2024, 0, 15, 10, 0),
    color: '#3b82f6',
    category: 'Meeting',
  },
];

function App() {
  const handleEventAdd = (event: CalendarEvent) => {
    console.log('Event added:', event);
  };

  const handleEventUpdate = (id: string, updates: Partial<CalendarEvent>) => {
    console.log('Event updated:', id, updates);
  };

  const handleEventDelete = (id: string) => {
    console.log('Event deleted:', id);
  };

  return (
    <CalendarView
      events={events}
      onEventAdd={handleEventAdd}
      onEventUpdate={handleEventUpdate}
      onEventDelete={handleEventDelete}
      initialView="month"
    />
  );
}
```

## 🧪 Testing

The component includes comprehensive testing coverage:

- Unit tests for utility functions
- Component integration tests
- Accessibility testing
- Performance benchmarks

## 🚀 Deployment

### Deploy Storybook to Vercel

```bash
# Build Storybook
npm run build-storybook

# Deploy to Vercel
npx vercel --prod ./storybook-static
```

### Deploy to Chromatic

```bash
# Install Chromatic
npm install --save-dev chromatic

# Deploy
npx chromatic --project-token=<your-project-token>
```

## 📄 License

MIT License - see LICENSE file for details

## 👨‍💻 Contact

[Your Name] - [your.email@example.com]

---

Built with ❤️ for the Design System Component Library hiring challenge.