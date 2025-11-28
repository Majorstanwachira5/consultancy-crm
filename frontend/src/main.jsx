import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './styles.css'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Resources from './pages/Resources'
import Certifications from './pages/Certifications'
import ContentManager from './pages/ContentManager'
import AnalyticsPage from './pages/AnalyticsPage'
import { isAuthenticated } from './utils/auth'
import Layout from './components/Layout' // Import Layout
import Header from './components/Header' // Import Header

// A wrapper component for authenticated routes that includes the Header
function AuthenticatedLayout({ children }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" />;
  }
  return (
    <>
      <Header />
      {children}
    </>
  );
}

function App(){
  return (
    <BrowserRouter>
      <Layout> {/* Layout wraps the entire application */}
        <Routes>
          <Route path="/login" element={<Login/>}/>
          
          {/* Protected routes */}
          <Route path="/" element={<AuthenticatedLayout><Dashboard/></AuthenticatedLayout>}/>
          <Route path="/resources" element={<AuthenticatedLayout><Resources/></AuthenticatedLayout>}/>
          <Route path="/certifications" element={<AuthenticatedLayout><Certifications/></AuthenticatedLayout>}/>
          <Route path="/content" element={<AuthenticatedLayout><ContentManager/></AuthenticatedLayout>}/>
          <Route path="/analytics" element={<AuthenticatedLayout><AnalyticsPage/></AuthenticatedLayout>}/>

          {/* Fallback for unknown paths */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<App />)