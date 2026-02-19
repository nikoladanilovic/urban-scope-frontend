import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from 'react';
import LoginComponent from './components/LoginComponent.jsx';
import EventsListComponent from './components/EventsListComponent.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

function App() {

  return (
    <Routes>
      <Route path="/login" element={<LoginComponent />} />

        <Route path="/events" element={
          <ProtectedRoute>
            <EventsListComponent />
          </ProtectedRoute>
        } />
      <Route path="*" element={<Navigate to="/login" />} />
      
    </Routes>
  )
}

export default App
