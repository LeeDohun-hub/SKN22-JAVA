import React, { useState, useEffect } from 'react'
import { brandApi, modelApi } from '../services/api'
import './Report.css'

function Report() {
  const [activeTab, setActiveTab] = useState('compare')
  const [brands, setBrands] = useState(['전체'])

  // 차량 비교 상태
  const [compareBrand1, setCompareBrand1] = useState('전체')
  const [compareModel1, setCompareModel1] = useState('전체')
  const [compareBrand2, setCompareBrand2] = useState('전체')
  const [compareModel2, setCompareModel2] = useState('전체')
  const [models1, setModels1] = useState(['전체'])
  const [models2, setModels2] = useState(['전체'])
  const [compareResults, setCompareResults] = useState(null)
  const [loadingCompare, setLoadingCompare] = useState(false)

  // 모델 프로필 상태
  const [profileBrand, setProfileBrand] = useState('전체')
  const [profileModel, setProfileModel] = useState('전체')
  const [profileModels, setProfileModels] = useState(['전체'])
  const [profileData, setProfileData] = useState(null)
  const [loadingProfile, setLoadingProfile] = useState(false)

  useEffect(() => {
    loadBrands()
  }, [])

  useEffect(() => {
    if (compareBrand1 !== '전체') {
      loadModels(compareBrand1, setModels1)
    } else {
      setModels1(['전체'])
    }
  }, [compareBrand1])

  useEffect(() => {
    if (compareBrand2 !== '전체') {
      loadModels(compareBrand2, setModels2)
    } else {
      setModels2(['전체'])
    }
  }, [compareBrand2])

  useEffect(() => {
    if (profileBrand !== '전체') {
      loadModels(profileBrand, setProfileModels)
    } else {
      setProfileModels(['전체'])
    }
  }, [profileBrand])

  const loadBrands = async () => {
    try {
      const res = await brandApi.getAll()
      setBrands(['전체', ...res.data])
    } catch (err) {
      console.error('브랜드 로딩 실패:', err)
    }
  }

  const loadModels = async (brandName, setModels) => {
    try {
      const res = await modelApi.getByBrand(brandName)
      setModels(['전체', ...res.data])
    } catch (err) {
      console.error('차종 로딩 실패:', err)
    }
  }

  const handleCompare = async () => {
    if (compareBrand1 === '전체' || compareModel1 === '전체' || 
        compareBrand2 === '전체' || compareModel2 === '전체') {
      alert('오류: 2대의 차량(브랜드와 차종)을 모두 정확히 선택해야 합니다.')
      return
    }

    setLoadingCompare(true)
    try {
      // TODO: 백엔드 API 호출
      // const res = await recallApi.compare(compareBrand1, compareModel1, compareBrand2, compareModel2)
      // setCompareResults(res.data)
      
      // 임시 데이터
      setCompareResults({
        vehicle1: {
          brand: compareBrand1,
          model: compareModel1,
          totalRecalls: 0,
          avgCorrectionRate: 0,
          keywords: []
        },
        vehicle2: {
          brand: compareBrand2,
          model: compareModel2,
          totalRecalls: 0,
          avgCorrectionRate: 0,
          keywords: []
        }
      })
      
      alert('차량 비교 기능은 백엔드 API 구현 후 사용 가능합니다.')
    } catch (err) {
      console.error('비교 실패:', err)
      alert('차량 비교 중 오류가 발생했습니다.')
    } finally {
      setLoadingCompare(false)
    }
  }

  const handleLoadProfile = async () => {
    if (profileBrand === '전체' || profileModel === '전체') {
      alert('브랜드와 차종을 선택해주세요.')
      return
    }

    setLoadingProfile(true)
    try {
      // TODO: 백엔드 API 호출
      // const res = await recallApi.getModelProfile(profileBrand, profileModel)
      // setProfileData(res.data)
      
      alert('모델 프로필 기능은 백엔드 API 구현 후 사용 가능합니다.')
    } catch (err) {
      console.error('프로필 로딩 실패:', err)
      alert('모델 프로필 로딩 중 오류가 발생했습니다.')
    } finally {
      setLoadingProfile(false)
    }
  }

  return (
    <div className="report-page">
      <h1>📊 분석 리포트</h1>
      <div className="info-message">
        차량 비교, 브랜드 랭킹, 개별 모델 분석 기능을 제공합니다.
      </div>
      <hr />

      <div className="tabs">
        <button
          className={`tab-button ${activeTab === 'compare' ? 'active' : ''}`}
          onClick={() => setActiveTab('compare')}
        >
          📊 차량 비교
        </button>
        <button
          className={`tab-button ${activeTab === 'brand' ? 'active' : ''}`}
          onClick={() => setActiveTab('brand')}
        >
          🏆 브랜드 리포트
        </button>
        <button
          className={`tab-button ${activeTab === 'model' ? 'active' : ''}`}
          onClick={() => setActiveTab('model')}
        >
          🔍 모델 프로필
        </button>
      </div>

      {activeTab === 'compare' && (
        <div className="tab-content">
          <h2>차량 비교</h2>
          <div className="info-box">
            비교하고 싶은 두 차량을 선택하고 '비교하기' 버튼을 눌러주세요.
          </div>

          <div className="compare-selection">
            <div className="vehicle-selection">
              <h3>차량 1 (비교 대상)</h3>
              <div className="form-group">
                <label>브랜드 선택</label>
                <select
                  value={compareBrand1}
                  onChange={(e) => setCompareBrand1(e.target.value)}
                >
                  {brands.map(brand => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>차종 선택</label>
                <select
                  value={compareModel1}
                  onChange={(e) => setCompareModel1(e.target.value)}
                  disabled={compareBrand1 === '전체'}
                >
                  {models1.map(model => (
                    <option key={model} value={model}>{model}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="vehicle-selection">
              <h3>차량 2 (비교 대상)</h3>
              <div className="form-group">
                <label>브랜드 선택</label>
                <select
                  value={compareBrand2}
                  onChange={(e) => setCompareBrand2(e.target.value)}
                >
                  {brands.map(brand => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>차종 선택</label>
                <select
                  value={compareModel2}
                  onChange={(e) => setCompareModel2(e.target.value)}
                  disabled={compareBrand2 === '전체'}
                >
                  {models2.map(model => (
                    <option key={model} value={model}>{model}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <button
            onClick={handleCompare}
            disabled={loadingCompare}
            className="compare-button"
          >
            {loadingCompare ? '비교 중...' : '비교하기'}
          </button>

          {compareResults && (
            <div className="compare-results">
              <h3>📊 {compareBrand1} {compareModel1} vs {compareBrand2} {compareModel2} 비교 결과</h3>
              <div className="results-grid">
                <div className="result-item">
                  <h4>🚗 {compareBrand1} {compareModel1}</h4>
                  <div className="metrics">
                    <div className="metric">
                      <span className="metric-label">총 리콜 건수</span>
                      <span className="metric-value">{compareResults.vehicle1.totalRecalls} 건</span>
                    </div>
                    <div className="metric">
                      <span className="metric-label">평균 시정률</span>
                      <span className="metric-value">{compareResults.vehicle1.avgCorrectionRate} %</span>
                    </div>
                  </div>
                  <div className="keywords-section">
                    <strong>주요 리콜 키워드 (Top 10)</strong>
                    {compareResults.vehicle1.keywords.length > 0 ? (
                      <div className="keywords-list">
                        {/* 키워드 차트는 백엔드 API 구현 후 추가 */}
                      </div>
                    ) : (
                      <p className="no-data">분석된 키워드 데이터가 없습니다.</p>
                    )}
                  </div>
                </div>

                <div className="result-item">
                  <h4>🚙 {compareBrand2} {compareModel2}</h4>
                  <div className="metrics">
                    <div className="metric">
                      <span className="metric-label">총 리콜 건수</span>
                      <span className="metric-value">{compareResults.vehicle2.totalRecalls} 건</span>
                    </div>
                    <div className="metric">
                      <span className="metric-label">평균 시정률</span>
                      <span className="metric-value">{compareResults.vehicle2.avgCorrectionRate} %</span>
                    </div>
                  </div>
                  <div className="keywords-section">
                    <strong>주요 리콜 키워드 (Top 10)</strong>
                    {compareResults.vehicle2.keywords.length > 0 ? (
                      <div className="keywords-list">
                        {/* 키워드 차트는 백엔드 API 구현 후 추가 */}
                      </div>
                    ) : (
                      <p className="no-data">분석된 키워드 데이터가 없습니다.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'brand' && (
        <div className="tab-content">
          <h2>브랜드 리포트</h2>
          <div className="info-box">
            DB에 저장된 전체 브랜드를 대상으로 '리콜 건수'와 '평균 시정률' 순위를 분석합니다.
          </div>
          <div className="coming-soon">
            <p>브랜드 리포트 기능은 백엔드 API 구현 후 사용 가능합니다.</p>
            <p>리콜 건수 순위와 평균 시정률 순위를 그래프로 확인할 수 있습니다.</p>
          </div>
        </div>
      )}

      {activeTab === 'model' && (
        <div className="tab-content">
          <h2>모델 상세 프로필</h2>
          <div className="info-box">
            관심 있는 차량의 종합 리콜 리포트를 확인해 보세요.
          </div>

          <div className="profile-selection">
            <div className="form-group">
              <label>1. 브랜드 선택</label>
              <select
                value={profileBrand}
                onChange={(e) => setProfileBrand(e.target.value)}
              >
                {brands.map(brand => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>2. 차종 선택</label>
              <select
                value={profileModel}
                onChange={(e) => setProfileModel(e.target.value)}
                disabled={profileBrand === '전체'}
              >
                {profileModels.map(model => (
                  <option key={model} value={model}>{model}</option>
                ))}
              </select>
            </div>
          </div>

          {profileBrand !== '전체' && profileModel !== '전체' && (
            <button
              onClick={handleLoadProfile}
              disabled={loadingProfile}
              className="profile-button"
            >
              {loadingProfile ? '로딩 중...' : '리포트 생성'}
            </button>
          )}

          {profileData && (
            <div className="profile-results">
              <h3>🚗 {profileBrand} {profileModel} 리포트</h3>
              {/* 프로필 데이터 표시는 백엔드 API 구현 후 추가 */}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Report
