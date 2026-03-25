import React from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import HomePage from '../.figma/2_722'
import PetListPage from '../.figma/2_189'
import PetDetailPage from '../.figma/2_456'
import DashboardPage from '../.figma/2_2'
import './App.scss'

function App() {
  const location = useLocation()

  return (
    <div className="app">
      <nav className="nav-bar">
        <div className="nav-brand">育爱连接</div>
        <div className="nav-links">
          <Link 
            to="/" 
            className={location.pathname === '/' ? 'active' : ''}
          >
            首页
          </Link>
          <Link 
            to="/pets" 
            className={location.pathname === '/pets' ? 'active' : ''}
          >
            宠物列表
          </Link>
          <Link 
            to="/pet/milo" 
            className={location.pathname === '/pet/milo' ? 'active' : ''}
          >
            宠物详情
          </Link>
          <Link 
            to="/dashboard" 
            className={location.pathname === '/dashboard' ? 'active' : ''}
          >
            个人中心
          </Link>
        </div>
      </nav>
      
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/pets" element={<PetListPage />} />
          <Route path="/pet/milo" element={<PetDetailPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
