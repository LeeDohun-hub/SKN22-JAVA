import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Header.css'

function Header() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [userName, setUserName] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    // 로그인 상태 확인 (JWT 토큰 확인)
    const token = localStorage.getItem('token')
    const isLoggedIn = !!token
    const name = localStorage.getItem('userName') || ''
    setLoggedIn(isLoggedIn)
    setUserName(name)
  }, [])

  const handleLogout = () => {
    // JWT 토큰 및 모든 인증 정보 제거
    localStorage.removeItem('token')
    localStorage.removeItem('loggedIn')
    localStorage.removeItem('userEmail')
    localStorage.removeItem('userName')
    localStorage.removeItem('phoneNumber')
    setLoggedIn(false)
    setUserName('')
    navigate('/')
  }

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <Link to="/" className="logo">
            🍋 레몬 스캐너
          </Link>
        </div>
        <div className="header-right">
          {loggedIn ? (
            <>
              <span className="user-name">안녕하세요, {userName}님</span>
              <Link to="/mypage" className="header-button">
                ⚙️ 마이페이지
              </Link>
              <button onClick={handleLogout} className="header-button">
                🚪 로그아웃
              </button>
            </>
          ) : (
            <>
              <Link to="/" className="header-button">
                🔑 로그인
              </Link>
              <Link to="/signup" className="header-button">
                ✍️ 회원가입
              </Link>
            </>
          )}
        </div>
      </div>
      <div className="header-divider"></div>
    </header>
  )
}

export default Header

