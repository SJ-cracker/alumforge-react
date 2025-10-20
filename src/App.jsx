import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import Header from './components/Header'
import Home from './pages/Home'
import Login from './pages/Login'
import StudentDashboard from './pages/StudentDashboard'
import AlumniDashboard from './pages/AlumniDashboard'
import AdminDashboard from './pages/AdminDashboard'
import AlumniRegistration from './pages/AlumniRegistration'
import Events from './pages/Events'
import About from './pages/About'
import Alumni from './pages/Alumni'
import ThankYou from './pages/ThankYou'
import Profile from './pages/Profile'
import NotFound from './pages/NotFound'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-white">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/studentdashboard" element={<StudentDashboard />} />
            <Route path="/alumnidashboard" element={<AlumniDashboard />} />
            <Route path="/admindashboard" element={<AdminDashboard />} />
            <Route path="/alumniregistration" element={<AlumniRegistration />} />
            <Route path="/events" element={<Events />} />
            <Route path="/about" element={<About />} />
            <Route path="/alumni" element={<Alumni />} />
            <Route path="/thankyou" element={<ThankYou />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App
