import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import About from './pages/About'
import Search from './pages/Search'
import Report from './pages/Report'
import PartsDictionary from './pages/PartsDictionary'
import FAQ from './pages/FAQ'
import Signup from './pages/Signup'
import MyPage from './pages/MyPage'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <div className="app-body">
          <Sidebar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/search" element={<Search />} />
              <Route path="/report" element={<Report />} />
              <Route path="/parts" element={<PartsDictionary />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/mypage" element={<MyPage />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  )
}

export default App

