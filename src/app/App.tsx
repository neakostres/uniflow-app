import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Search from './pages/Search';
import Map from './pages/Map';
import ARNavigation from './pages/ARNavigation';
import AIChat from './pages/AIChat';
import Schedule from './pages/Schedule';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import ReportBug from './pages/ReportBug';
import AdminPOI from './pages/AdminPOI';
import AdminUploadMap from './pages/AdminUploadMap';

export default function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/home" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/map" element={<Map />} />
          <Route path="/ar-navigation" element={<ARNavigation />} />
          <Route path="/ai-chat" element={<AIChat />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/report-bug" element={<ReportBug />} />
          <Route path="/admin/poi" element={<AdminPOI />} />
          <Route path="/admin/map-upload" element={<AdminUploadMap />} />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}
