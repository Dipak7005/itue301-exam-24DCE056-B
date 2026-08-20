import React from 'react';
import HomePage from './pages/HomePage';
import DoctorsPage from './pages/DoctorsPage';
import BookingPage from './pages/BookingPage';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <HomePage />
      <hr className="divider" />
      <DoctorsPage />
      <hr className="divider" />
      <BookingPage />
    </div>
  );
}

export default App;
