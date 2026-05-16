import React from 'react';
import Register from './components/Auth/Register';
import Login from './components/Auth/Login';
import Dashboard from './components/Dashboard';
import Navbar from './components/Navbar';
import PatientRequest from './components/PatientRequest';
import Profile from './components/Profile';
import ProviderCategories from './components/ProviderCategories';
import Settings from './components/Settings';
import TrackOrder from './components/TrackOrder';
import TrackPatient from './components/TrackPatient';

function App() {
  return (
    <div>
      <h1>Welcome to Healthcare Platform App</h1>
      <Navbar />
      <Register />
      <Login />
      <Dashboard />
      <PatientRequest />
      <Profile />
      <ProviderCategories />
      <Settings />
      <TrackOrder />
      <TrackPatient />
    </div>
  );
}

export default App;