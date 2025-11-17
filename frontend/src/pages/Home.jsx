import React, { useState, useEffect } from 'react'
import { recallApi, newsApi, authApi } from '../services/api'
import './Home.css'

function Home() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [summaryStats, setSummaryStats] = useState(null)
  const [news, setNews] = useState([])
  const [loginForm, setLoginForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const isLoggedIn = !!token
    setLoggedIn(isLoggedIn)

    if (isLoggedIn) {
      loadDashboardData()
    }
  }, [])

  const loadDashboardData = async () => {
    try {
      const [statsResponse, newsResponse] = await Promise.all([
        recallApi.getSummary(),
        newsApi.getNews('자동차 리콜'),
      ])
      setSummaryStats(statsResponse.data)
      setNews(newsResponse.data)
    } catch (err) {
      console.error('데이터 로딩 실패:', err)
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await authApi.login(loginForm.email, loginForm.password)
      
      if (response.data.token) {
        // JWT 토큰 및 사용자 정보 저장
        localStorage.setItem('token', response.data.token)
        localStorage.setItem('loggedIn', 'true')
        localStorage.setItem('userEmail', response.data.email)
        localStorage.setItem('userName', response.data.username)
        
        setLoggedIn(true)
        setError('')
        loadDashboardData()
      } else {
        setError(response.data.message || '로그인에 실패했습니다.')
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || '로그인 중 오류가 발생했습니다.'
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="home">
      <h1>🍋 레몬 스캐너 (Lemon Scanner)</h1>
      <h2>자동차 리콜 현황 분석 및 비교 대시보드</h2>
      <hr />

      {loggedIn ? (
        <>
          {summaryStats && (
            <>
              <h3>📊 리콜 현황 요약</h3>
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-label">총 리콜 건수</div>
                  <div className="stat-value">
                    {summaryStats.total_recalls?.toLocaleString()} 건
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-label">리콜 대상 브랜드 수</div>
                  <div className="stat-value">
                    {summaryStats.total_brands?.toLocaleString()} 개
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-label">리콜 대상 총 차종 수</div>
                  <div className="stat-value">
                    {summaryStats.total_models?.toLocaleString()} 종
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-label">최다 리콜 브랜드</div>
                  <div className="stat-value">
                    {summaryStats.most_recall_brand?.[0] || 'N/A'}
                  </div>
                  <div className="stat-subvalue">
                    {summaryStats.most_recall_brand?.[1]?.toLocaleString()} 건
                  </div>
                </div>
              </div>
              {summaryStats.data_period?.min_date !== 'N/A' && (
                <p className="data-period">
                  ℹ️ (데이터 기준 기간: {summaryStats.data_period.min_date} ~{' '}
                  {summaryStats.data_period.max_date})
                </p>
              )}
            </>
          )}
          <hr />

          <h3>📰 최신 리콜 뉴스</h3>
          <p className="caption">
            Powered by{' '}
            <a
              href="https://developers.naver.com/products/service-api/search/search.md"
              target="_blank"
              rel="noopener noreferrer"
            >
              Naver Search API
            </a>
          </p>
          <div className="news-list">
            {news.map((item, index) => (
              <div key={index} className="news-item">
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="news-title"
                >
                  {item.title}
                </a>
                <p className="news-description">
                  {item.description?.substring(0, 100)}...
                </p>
                <hr />
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="login-section">
          <h3>로그인이 필요합니다</h3>
          <form onSubmit={handleLogin} className="login-form">
            <input
              type="email"
              placeholder="이메일 (테스트: test@test.com)"
              value={loginForm.email}
              onChange={(e) =>
                setLoginForm({ ...loginForm, email: e.target.value })
              }
              required
            />
            <input
              type="password"
              placeholder="비밀번호 (테스트: 1234)"
              value={loginForm.password}
              onChange={(e) =>
                setLoginForm({ ...loginForm, password: e.target.value })
              }
              required
            />
            {error && <div className="error-message">{error}</div>}
            <button type="submit" disabled={loading}>
              {loading ? '로그인 중...' : '로그인'}
            </button>
          </form>
        </div>
      )}

      <hr />
      <h3>💡 리콜 절차 & 꿀팁</h3>
      <div className="tips-section">
        <h4>1. 리콜 대상 확인 방법</h4>
        <ul>
          <li>
            <a
              href="https://www.car.go.kr/home/main.do"
              target="_blank"
              rel="noopener noreferrer"
            >
              자동차리콜센터(car.go.kr)
            </a>{' '}
            공식 사이트 접속
          </li>
          <li>차량번호 또는 차대번호(VIN) 17자리 입력</li>
          <li>본인 차량의 리콜 대상 여부 즉시 확인</li>
        </ul>

        <h4>2. 리콜 절차</h4>
        <ul>
          <li>
            <strong>(통지)</strong> 차량 제조사로부터 리콜 통지서(우편, 문자 등)
            수신
          </li>
          <li>
            <strong>(예약)</strong> 해당 차량 제조사의 공식 서비스센터에 정비
            예약
          </li>
          <li>
            <strong>(조치)</strong> 예약된 날짜에 방문하여 <strong>무상</strong>으로
            점검 및 수리 진행
          </li>
        </ul>

        <h4>3. 리콜 vs 무상수리 차이점</h4>
        <ul>
          <li>
            <strong>리콜 (강제/자발적)</strong>: 안전 운행에{' '}
            <strong>중대한 지장</strong>을 주는 결함 (예: 화재, 시동 꺼짐,
            브레이크). 법적 의무이며 시정 기간(1년 6개월)이 정해져 있음.
          </li>
          <li>
            <strong>무상수리</strong>: 안전과 <strong>직접 관련 없는</strong> 결함
            (예: 소음, 부품 내구성). 제조사가 고객 만족을 위해 자발적으로 제공.
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Home

