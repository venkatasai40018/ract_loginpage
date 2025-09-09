import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Login from './Authentication/Login';
import Signup from './Authentication/Signup';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';

function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
  <Route path="/login" element={<Login/>} />
  <Route path="/signup" element={<Signup/>} />
  <Route path="/dashboard" element={<Dashboard/>} />
  <Route path="/home" element={<Home/>} />
  <Route path="/profile" element={<Profile/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
