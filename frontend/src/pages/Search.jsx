import React, { useState, useEffect } from 'react'
import { recallApi, brandApi, modelApi, keywordApi } from '../services/api'
import './Search.css'

function Search() {
  const [brands, setBrands] = useState(['전체'])
  const [models, setModels] = useState(['전체'])
  const [keywords, setKeywords] = useState(['전체'])
  const [keywordDesc, setKeywordDesc] = useState({})
  
  const [selectedBrand, setSelectedBrand] = useState('전체')
  const [selectedModel, setSelectedModel] = useState('전체')
  const [selectedYear, setSelectedYear] = useState('전체')
  const [selectedKeyword, setSelectedKeyword] = useState('전체')
  
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [loadingModels, setLoadingModels] = useState(false)
  const [selectedRecall, setSelectedRecall] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadInitialData()
  }, [])

  useEffect(() => {
    if (selectedBrand !== '전체') {
      loadModels(selectedBrand)
    } else {
      setModels(['전체'])
      setSelectedModel('전체')
      setError(null)
    }
  }, [selectedBrand])

  const loadInitialData = async () => {
    try {
      const [brandsRes, keywordsRes] = await Promise.all([
        brandApi.getAll(),
        keywordApi.getAllWithDesc(),
      ])
      setBrands(['전체', ...brandsRes.data])
      setKeywords(['전체', ...Object.keys(keywordsRes.data)])
      setKeywordDesc(keywordsRes.data)
    } catch (err) {
      console.error('데이터 로딩 실패:', err)
    }
  }

  const loadModels = async (brandName) => {
    setLoadingModels(true)
    setError(null)
    try {
      const res = await modelApi.getByBrand(brandName)
      if (res.data && res.data.length > 0) {
        setModels(['전체', ...res.data])
        setSelectedModel('전체') // 차종 목록이 변경되면 선택값 초기화
      } else {
        setModels(['전체'])
        setError(`${brandName} 브랜드의 차종 데이터가 없습니다. 차종을 '전체'로 선택하여 검색할 수 있습니다.`)
      }
    } catch (err) {
      console.error('차종 로딩 실패:', err)
      setModels(['전체']) // 에러 발생 시에도 '전체'는 유지
      setError(`차종 목록을 불러오는데 실패했습니다. 차종을 '전체'로 선택하여 검색할 수 있습니다.`)
    } finally {
      setLoadingModels(false)
    }
  }

  const handleSearch = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const year = selectedYear === '전체' ? null : parseInt(selectedYear)
      const res = await recallApi.search({
        brand: selectedBrand,
        model: selectedModel,
        year: year,
        keyword: selectedKeyword,
      })
      if (res.data && res.data.length > 0) {
        setResults(res.data)
        setSelectedRecall(null)
        setError(null)
      } else {
        setResults([])
        setError('검색 결과가 없습니다. 다른 조건으로 검색해보세요.')
      }
    } catch (err) {
      console.error('검색 실패:', err)
      const errorMessage = err.response?.data?.message || err.message || '검색 중 오류가 발생했습니다.'
      setError(`검색 실패: ${errorMessage}. 다시 시도해주세요.`)
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  const currentYear = new Date().getFullYear()
  const years = ['전체', ...Array.from({ length: currentYear - 2014 }, (_, i) => currentYear - i)]

  return (
    <div className="search-page">
      <h1>🍋 상세 검색</h1>
      <hr />

      <div className="search-container">
        <div className="search-sidebar">
          <h3>🔍 상세 검색 필터</h3>
          <form onSubmit={handleSearch}>
            <div className="form-group">
              <label>1. 브랜드 선택</label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
              >
                {brands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>2. 차종 선택</label>
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                disabled={selectedBrand === '전체' || loadingModels}
              >
                {loadingModels ? (
                  <option>로딩 중...</option>
                ) : (
                  models.map((model) => (
                    <option key={model} value={model}>
                      {model}
                    </option>
                  ))
                )}
              </select>
              {error && selectedBrand !== '전체' && (
                <p className="error-message">{error}</p>
              )}
            </div>

            <div className="form-group">
              <label>3. 리콜연도 선택</label>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
              >
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>4. 리콜사유 키워드 선택</label>
              <select
                value={selectedKeyword}
                onChange={(e) => setSelectedKeyword(e.target.value)}
              >
                {keywords.map((keyword) => (
                  <option key={keyword} value={keyword}>
                    {keyword}
                  </option>
                ))}
              </select>
              {selectedKeyword !== '전체' && keywordDesc[selectedKeyword] && (
                <p className="keyword-desc">
                  ℹ️ <strong>{selectedKeyword}</strong>:{' '}
                  {keywordDesc[selectedKeyword]}
                </p>
              )}
            </div>

            <button type="submit" disabled={loading} className="search-button">
              {loading ? '검색 중...' : '상세 리콜 내역 검색'}
            </button>
          </form>
        </div>

        <div className="search-results">
          {error && !loading && (
            <div className="error-message-box">
              {error}
            </div>
          )}
          {loading && (
            <div className="info-message">
              검색 중...
            </div>
          )}
          {!loading && results.length === 0 && !error && (
            <div className="info-message">
              왼쪽 사이드바에서 검색 조건을 선택한 후 검색 버튼을 눌러주세요.
            </div>
          )}
          {!loading && results.length > 0 && (
            <>
              <div className="success-message">
                총 {results.length}건의 리콜 정보를 찾았습니다. (최대 200건)
              </div>
              <table className="results-table">
                <thead>
                  <tr>
                    <th>브랜드</th>
                    <th>차종</th>
                    <th>리콜개시일</th>
                    <th>생산시작</th>
                    <th>생산종료</th>
                    <th>리콜대수</th>
                    <th>시정대수</th>
                    <th>시정률(%)</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((recall) => (
                    <tr
                      key={recall.recallId}
                      onClick={() => setSelectedRecall(recall)}
                      className="result-row"
                    >
                      <td>{recall.brand}</td>
                      <td>{recall.model}</td>
                      <td>{recall.recallDate || '-'}</td>
                      <td>{recall.prodFrom || '-'}</td>
                      <td>{recall.prodTo || '-'}</td>
                      <td>{recall.recallCount?.toLocaleString() || '-'}</td>
                      <td>{recall.correctionCount?.toLocaleString() || '-'}</td>
                      <td>
                        {recall.correctionRate
                          ? recall.correctionRate.toFixed(2)
                          : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {selectedRecall && (
                <div className="recall-detail">
                  <hr />
                  <h3>🔍 선택된 리콜 상세</h3>
                  <div className="detail-section">
                    <strong>전체 리콜 사유:</strong>
                    <div className="reason-box">{selectedRecall.reason}</div>
                    {selectedRecall.keywords && selectedRecall.keywords.length > 0 && (
                      <div className="keywords">
                        <strong>키워드:</strong>{' '}
                        {selectedRecall.keywords.join(', ')}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Search

