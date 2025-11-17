import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authApi } from '../services/api'
import './Signup.css'

function Signup() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    phone: ''
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const isValidEmail = (email) => {
    const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    return pattern.test(email)
  }

  const validatePassword = (password) => {
    if (password.length < 8) {
      return { valid: false, message: '비밀번호는 8자 이상이어야 합니다.' }
    }
    if (!/[a-zA-Z]/.test(password)) {
      return { valid: false, message: '비밀번호는 영문자를 포함해야 합니다.' }
    }
    if (!/\d/.test(password)) {
      return { valid: false, message: '비밀번호는 숫자를 포함해야 합니다.' }
    }
    if (!/[!@#$%^&*()_+=\-{}\[\]:\"';<>,./?]/.test(password)) {
      return { valid: false, message: '비밀번호는 특수문자를 포함해야 합니다.' }
    }
    return { valid: true, message: '' }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // 에러 초기화
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrors({})

    // 필수 항목 검증
    if (!formData.email || !formData.username || !formData.password || !formData.confirmPassword) {
      setErrors({ general: '필수 항목(이메일, 이름, 비밀번호)을 모두 입력해주세요.' })
      return
    }

    // 이메일 유효성 검사
    if (!isValidEmail(formData.email)) {
      setErrors({ email: '유효한 이메일 주소를 입력해주세요.' })
      return
    }

    // 비밀번호 일치 확인
    if (formData.password !== formData.confirmPassword) {
      setErrors({ confirmPassword: '비밀번호가 일치하지 않습니다.' })
      return
    }

    // 비밀번호 강도 검사
    const passwordValidation = validatePassword(formData.password)
    if (!passwordValidation.valid) {
      setErrors({ password: passwordValidation.message })
      return
    }

    setLoading(true)

    try {
      const signupData = {
        email: formData.email,
        username: formData.username,
        password: formData.password,
        phone: formData.phone || null
      }

      const response = await authApi.signup(signupData)
      
      if (response.data.token) {
        // JWT 토큰 및 사용자 정보 저장
        localStorage.setItem('token', response.data.token)
        localStorage.setItem('loggedIn', 'true')
        localStorage.setItem('userEmail', response.data.email)
        localStorage.setItem('userName', response.data.username)
        if (formData.phone) {
          localStorage.setItem('phoneNumber', formData.phone)
        }

        // 성공 메시지
        alert(`${formData.username}님, 회원가입을 축하합니다!`)
        
        // 홈으로 이동
        setTimeout(() => {
          navigate('/')
          window.location.reload() // 헤더 업데이트를 위해 새로고침
        }, 1000)
      } else {
        setErrors({ general: response.data.message || '회원가입에 실패했습니다.' })
      }

    } catch (err) {
      console.error('회원가입 실패:', err)
      const errorMessage = err.response?.data?.message || '회원가입 중 오류가 발생했습니다. 다시 시도해주세요.'
      setErrors({ general: errorMessage })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="signup-page">
      <h1>✍️ Lemon Scanner 회원가입</h1>
      <hr />

      <div className="signup-container">
        <form onSubmit={handleSubmit} className="signup-form">
          <p className="form-description">필수 정보를 입력해주세요.</p>

          {errors.general && (
            <div className="error-message">{errors.general}</div>
          )}

          <div className="form-group">
            <label htmlFor="email">이메일 (ID) *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@email.com"
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="username">이름 (닉네임) *</label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="레몬스캐너"
              className={errors.username ? 'error' : ''}
            />
            {errors.username && <span className="field-error">{errors.username}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="password">비밀번호 *</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="8자 이상, 영문/숫자/특수문자 포함"
              className={errors.password ? 'error' : ''}
            />
            {errors.password && <span className="field-error">{errors.password}</span>}
            <div className="password-hint">
              비밀번호는 8자 이상이며, 영문자, 숫자, 특수문자를 포함해야 합니다.
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">비밀번호 확인 *</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="비밀번호를 다시 입력하세요"
              className={errors.confirmPassword ? 'error' : ''}
            />
            {errors.confirmPassword && <span className="field-error">{errors.confirmPassword}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="phone">전화번호 (선택)</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="010-1234-5678"
            />
          </div>

          <button type="submit" disabled={loading} className="submit-button">
            {loading ? '가입 중...' : '가입하기'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Signup
