import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './MyPage.css'

function MyPage() {
  const navigate = useNavigate()
  const [loggedIn, setLoggedIn] = useState(false)
  const [userInfo, setUserInfo] = useState({
    email: '',
    username: '',
    phone: ''
  })
  const [editMode, setEditMode] = useState(false)
  const [editData, setEditData] = useState({
    username: '',
    phone: ''
  })

  useEffect(() => {
    const token = localStorage.getItem('token')
    const isLoggedIn = !!token
    setLoggedIn(isLoggedIn)

    if (isLoggedIn) {
      const email = localStorage.getItem('userEmail') || ''
      const username = localStorage.getItem('userName') || ''
      const phone = localStorage.getItem('phoneNumber') || ''

      setUserInfo({ email, username, phone })
      setEditData({ username, phone })
    }
  }, [])

  const handleEdit = () => {
    setEditMode(true)
  }

  const handleCancel = () => {
    setEditData({ username: userInfo.username, phone: userInfo.phone })
    setEditMode(false)
  }

  const handleSave = () => {
    // TODO: 백엔드 API 호출
    // 실제로는 백엔드 API를 통해 사용자 정보를 업데이트해야 함
    
    // 임시: 로컬 스토리지 업데이트
    localStorage.setItem('userName', editData.username)
    if (editData.phone) {
      localStorage.setItem('phoneNumber', editData.phone)
    }

    setUserInfo(prev => ({
      ...prev,
      username: editData.username,
      phone: editData.phone
    }))
    setEditMode(false)
    alert('정보가 저장되었습니다.')
  }

  const handleLogout = () => {
    // JWT 토큰 및 모든 인증 정보 제거
    localStorage.removeItem('token')
    localStorage.removeItem('loggedIn')
    localStorage.removeItem('userEmail')
    localStorage.removeItem('userName')
    localStorage.removeItem('phoneNumber')
    
    setLoggedIn(false)
    alert('로그아웃되었습니다.')
    navigate('/')
    window.location.reload()
  }

  if (!loggedIn) {
    return (
      <div className="mypage-page">
        <h1>⚙️ 마이페이지</h1>
        <hr />
        <div className="warning-message">
          로그인이 필요한 페이지입니다. 홈 화면에서 로그인해주세요.
        </div>
        <button onClick={() => navigate('/')} className="home-button">
          홈으로 이동
        </button>
      </div>
    )
  }

  return (
    <div className="mypage-page">
      <h1>⚙️ 마이페이지</h1>
      <hr />

      <div className="mypage-container">
        <div className="welcome-section">
          <h2>👋 {userInfo.username}님, 환영합니다.</h2>
        </div>

        <div className="user-info-section">
          <h3>회원 정보</h3>
          <div className="info-item">
            <label>이메일:</label>
            <span>{userInfo.email || '정보 없음'}</span>
          </div>
          <div className="info-item">
            <label>이름 (닉네임):</label>
            {editMode ? (
              <input
                type="text"
                value={editData.username}
                onChange={(e) => setEditData(prev => ({ ...prev, username: e.target.value }))}
                className="edit-input"
              />
            ) : (
              <span>{userInfo.username || '정보 없음'}</span>
            )}
          </div>
          <div className="info-item">
            <label>전화번호:</label>
            {editMode ? (
              <input
                type="tel"
                value={editData.phone}
                onChange={(e) => setEditData(prev => ({ ...prev, phone: e.target.value }))}
                placeholder="010-1234-5678"
                className="edit-input"
              />
            ) : (
              <span>{userInfo.phone || '정보 없음'}</span>
            )}
          </div>
        </div>

        <div className="action-section">
          {editMode ? (
            <div className="edit-buttons">
              <button onClick={handleSave} className="save-button">
                정보 저장
              </button>
              <button onClick={handleCancel} className="cancel-button">
                취소
              </button>
            </div>
          ) : (
            <button onClick={handleEdit} className="edit-button">
              회원 정보 수정
            </button>
          )}
        </div>

        <hr className="divider" />

        <div className="logout-section">
          <button onClick={handleLogout} className="logout-button">
            🚪 로그아웃
          </button>
        </div>
      </div>
    </div>
  )
}

export default MyPage
