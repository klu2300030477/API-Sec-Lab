import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Theory from './pages/Theory';
import TheoryDetail from './pages/TheoryDetail';
import Assignments from './pages/Assignments';
import LabModules from './pages/LabModules';
import LabDetail from './pages/LabDetail';

function Layout({ children }) {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-area">
        <Navbar />
        <main className="content">{children}</main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<ProtectedRoute><Layout><Dashboard/></Layout></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Layout><Profile/></Layout></ProtectedRoute>} />
      <Route path="/theory" element={<ProtectedRoute><Layout><Theory/></Layout></ProtectedRoute>} />
      <Route path="/theory/:id" element={<ProtectedRoute><Layout><TheoryDetail/></Layout></ProtectedRoute>} />
      <Route path="/assignments" element={<ProtectedRoute><Layout><Assignments/></Layout></ProtectedRoute>} />
      <Route path="/labs" element={<ProtectedRoute><Layout><LabModules/></Layout></ProtectedRoute>} />
      <Route path="/labs/:id" element={<ProtectedRoute><Layout><LabDetail/></Layout></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}