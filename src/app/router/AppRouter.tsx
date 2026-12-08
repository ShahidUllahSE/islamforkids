import { Navigate, Route, Routes } from 'react-router-dom'
import { HomePage } from '@/pages/HomePage'
import { ParentHomePage } from '@/pages/ParentHomePage'
// import { RolePage } from '@/pages/RolePage'
// import { LoginPage } from '@/pages/LoginPage'
import { WelcomePage } from '@/pages/WelcomePage'

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<WelcomePage />} />
      <Route path="/2" element={<WelcomePage />} />
      <Route path="/3" element={<WelcomePage />} />
      {/* Separate login page paused — login opens as modal on kid home */}
      {/* <Route path="/login" element={<LoginPage />} /> */}
      {/* <Route path="/role" element={<RolePage />} /> */}
      <Route path="/kid/home" element={<HomePage />} />
      <Route path="/parent/home" element={<ParentHomePage />} />
      <Route path="/login" element={<Navigate to="/kid/home" replace />} />
      <Route path="/home" element={<Navigate to="/kid/home" replace />} />
      <Route path="/role" element={<Navigate to="/kid/home" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
