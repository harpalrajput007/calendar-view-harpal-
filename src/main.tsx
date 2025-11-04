import React from 'react'
import ReactDOM from 'react-dom/client'
import { CalendarView } from './components/Calendar/CalendarView'
import './styles/globals.css'

const sampleEvents = [
  {
    id: 'evt-1',
    title: 'Team Standup',
    startDate: new Date(2024, 0, 15, 9, 0),
    endDate: new Date(2024, 0, 15, 9, 30),
    color: '#3b82f6',
  },
]

ReactDOM.createRoot(document.getElementById('root')!).render(
  <CalendarView
    events={sampleEvents}
    onEventAdd={() => {}}
    onEventUpdate={() => {}}
    onEventDelete={() => {}}
  />
)