import { BrowserRouter, Routes, Route, Navigate } from 'react-router'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'

import Login from './pages/Login'
import Register from './pages/Register'
import Category from './pages/Category'
import Currency from './pages/Currency'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/categories" element={
            <ProtectedRoute><Category /></ProtectedRoute>
          } />
          <Route path="/currencies" element={
            <ProtectedRoute><Currency /></ProtectedRoute>
          } />

          <Route path="*" element={<Navigate to="/categories" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
