import React, { useState, useEffect } from 'react'
import { recallApi } from '../services/api'
import './FAQ.css'

function FAQ() {
  const [dataPeriod, setDataPeriod] = useState({ min_date: 'N/A', max_date: 'N/A' })
  const [activeTab, setActiveTab] = useState('faq')

  useEffect(() => {
    loadDataPeriod()
  }, [])

  const loadDataPeriod = async () => {
    try {
      const res = await recallApi.getSummary()
      if (res.data && res.data.data_period) {
        setDataPeriod(res.data.data_period)
      }
    } catch (err) {
      console.error('데이터 기간 로딩 실패:', err)
    }
  }

  return (
    <div className="faq-page">
      <h1>❓ 자주 묻는 질문 (FAQ)</h1>
      <div className="info-message">
        레몬 스캐너 프로젝트와 자동차 리콜에 대해 자주 묻는 질문들을 모았습니다.
      </div>
      <hr />

      <div className="tabs">
        <button
          className={`tab-button ${activeTab === 'faq' ? 'active' : ''}`}
          onClick={() => setActiveTab('faq')}
        >
          ❓ 자주 묻는 질문 (FAQ)
        </button>
        <button
          className={`tab-button ${activeTab === 'contact' ? 'active' : ''}`}
          onClick={() => setActiveTab('contact')}
        >
          ✉️ 개인 문의하기
        </button>
      </div>

      {activeTab === 'faq' && (
        <div className="faq-content">
          <section className="faq-section">
            <h2>프로젝트 (레몬 스캐너) 관련</h2>

            <div className="faq-item">
              <h3>Q. 🍋 '레몬 스캐너' 프로젝트는 무엇인가요?</h3>
              <div className="faq-answer">
                <p>
                  이 프로젝트는 SK Networks Family AI Camp 22기 4조의 1차 프로젝트입니다.
                </p>
                <p>
                  국내에 등록된 차량의 리콜 데이터를 수집, 분석하여 사용자에게 유용한 정보로 제공하는 것을 목표로 합니다.
                </p>
                <p>
                  자세한 내용은 <strong>🚀 프로젝트 소개</strong> 페이지를 참고해주세요!
                </p>
              </div>
            </div>

            <div className="faq-item">
              <h3>Q. 💾 이 앱의 데이터는 얼마나 최신인가요?</h3>
              <div className="faq-answer">
                <p>
                  이 앱의 데이터는 `sql/load_data_from_excel.py` 스크립트를 수동으로 실행할 때만 업데이트됩니다.
                </p>
                <p>
                  따라서 <strong>실시간 데이터가 아닙니다.</strong>
                </p>
                <p>
                  현재 DB에 저장된 데이터의 기준 기간은 아래와 같습니다.
                </p>
                {dataPeriod.min_date !== 'N/A' && (
                  <div className="data-period-box">
                    <strong>현재 데이터 기준 기간: {dataPeriod.min_date} ~ {dataPeriod.max_date}</strong>
                  </div>
                )}
              </div>
            </div>
          </section>

          <hr className="section-divider" />

          <section className="faq-section">
            <h2>리콜 정보 관련</h2>

            <div className="faq-item">
              <h3>Q. 🚗 제 차가 리콜 대상인지 어떻게 확인하나요?</h3>
              <div className="faq-answer">
                <p>
                  가장 정확하고 빠른 방법은 <strong>자동차리콜센터</strong> 공식 사이트를 이용하는 것입니다.
                </p>
                <ol>
                  <li><a href="https://www.car.go.kr/home/main.do" target="_blank" rel="noopener noreferrer">자동차리콜센터(car.go.kr)</a> 사이트에 접속합니다.</li>
                  <li>'리콜알리미' 섹션에서 <strong>차량번호</strong> 또는 <strong>차대번호(VIN) 17자리</strong>를 입력합니다.</li>
                  <li>본인 차량의 리콜 대상 여부와 조치 현황을 즉시 확인할 수 있습니다.</li>
                </ol>
                <p>
                  리콜 대상이라면, 제조사의 공식 서비스센터에 예약 후 방문하여 <strong>무상으로 조치</strong>를 받으실 수 있습니다.
                </p>
                <a
                  href="https://www.car.go.kr/home/main.do"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-button"
                >
                  자동차리콜센터 바로가기
                </a>
              </div>
            </div>

            <div className="faq-item">
              <h3>Q. 💡 리콜(Recall)과 무상수리는 어떻게 다른가요?</h3>
              <div className="faq-answer">
                <p><strong>가장 큰 차이는 '안전'과 '강제성'입니다.</strong></p>
                <div className="comparison-box">
                  <div className="comparison-item">
                    <h4>리콜 (법적 의무)</h4>
                    <ul>
                      <li><strong>이유:</strong> 안전 운행에 <strong>중대한 지장</strong>을 주는 결함 (예: 화재, 시동 꺼짐, 브레이크 결함)</li>
                      <li><strong>특징:</strong> 법적 의무이며, 제조사는 차량 소유주에게 이 사실을 <strong>공개적으로 통지</strong>해야 합니다. 시정 기간(보통 1년 6개월)이 정해져 있습니다.</li>
                    </ul>
                  </div>
                  <div className="comparison-item">
                    <h4>무상수리 (자발적 서비스)</h4>
                    <ul>
                      <li><strong>이유:</strong> 안전과 <strong>직접 관련 없는</strong> 결함 (예: 소음, 부품 내구성 불만, 편의장치 작동 불량)</li>
                      <li><strong>특징:</strong> 제조사가 고객 만족 차원에서 자발적으로 제공하는 '서비스'입니다. 통지 의무가 없어 소유주가 모르면 받지 못하는 경우도 많습니다.</li>
                    </ul>
                  </div>
                </div>
                <p>더 궁금한 점이 있다면 아래 링크를 참고하세요.</p>
                <a
                  href="https://brunch.co.kr/@emforce/301"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-button"
                >
                  리콜 vs 무상수리 차이점
                </a>
              </div>
            </div>

            <div className="faq-item">
              <h3>Q. 📖 리콜 절차 가이드가 필요해요.</h3>
              <div className="faq-answer">
                <p>
                  리콜 대상 확인부터 신청, 수리 절차까지 전 과정을 알기 쉽게 설명한 가이드입니다.
                </p>
                <p>
                  또한, 중고차 구매 시 리콜 정보를 어플로 확인하는 팁도 얻을 수 있습니다.
                </p>
                <a
                  href="https://pro.re.kr/자동차-리콜-대상-확인-방법과-신청-절차-완벽-가이드/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-button"
                >
                  절차 가이드 보기 (pro.re.kr)
                </a>
              </div>
            </div>

            <div className="faq-item">
              <h3>Q. ⚙️ 'ECU', 'BMS', 'MDPS'가 무슨 뜻인가요?</h3>
              <div className="faq-answer">
                <p>리콜 사유에 자주 등장하는 약어들입니다.</p>
                <ul>
                  <li><strong>ECU (Electronic Control Unit):</strong> 자동차의 '두뇌' 역할을 하는 전자 제어 유닛입니다.</li>
                  <li><strong>BMS (Battery Management System):</strong> (주로 전기차/하이브리드) 배터리를 관리하는 시스템입니다.</li>
                  <li><strong>MDPS (Motor-Driven Power Steering):</strong> 전동식 파워 스티어링(핸들)입니다.</li>
                </ul>
                <p>더 자세한 내용은 <strong>🚗 부품 사전</strong> 페이지를 참고해주세요!</p>
              </div>
            </div>
          </section>

          <hr className="section-divider" />

          <section className="faq-section">
            <h2>앱 활용 팁</h2>

            <div className="faq-item">
              <h3>Q. 🔍 구매하려는 차량의 리콜 이력을 어떻게 확인하나요?</h3>
              <div className="faq-answer">
                <p><strong>🍋 상세 검색</strong> 페이지를 활용하세요.</p>
                <p>
                  궁금한 차량의 <strong>브랜드</strong>와 <strong>차종</strong>을 선택하고, <strong>연도</strong>까지 지정하여 검색하면 해당 차량의 모든 리콜 이력을 한눈에 볼 수 있습니다. 구매 전 잠재적 결함을 파악하는 데 큰 도움이 됩니다.
                </p>
              </div>
            </div>

            <div className="faq-item">
              <h3>Q. ⚖️ 두 차량 중 어떤 걸 사야 할지 모르겠어요. 비교할 수 있나요?</h3>
              <div className="faq-answer">
                <p><strong>📊 차량 비교</strong> 페이지를 활용하세요.</p>
                <p>
                  비교하고 싶은 <strong>차량 1</strong>과 <strong>차량 2</strong>를 각각 선택하고 '비교하기' 버튼을 누르면, 두 차량의 <strong>총 리콜 건수, 평균 시정률, 주요 결함 키워드(TOP 10)</strong>를 그래프로 한눈에 비교할 수 있습니다.
                </p>
              </div>
            </div>

            <div className="faq-item">
              <h3>Q. 🏆 어떤 브랜드가 가장 신뢰할 만한가요?</h3>
              <div className="faq-answer">
                <p><strong>🏆 브랜드 리포트</strong> 페이지를 확인해 보세요.</p>
                <ul>
                  <li><strong>리콜 건수 순위</strong>에서는 어떤 브랜드가 리콜을 많이 했는지 볼 수 있습니다.</li>
                  <li><strong>평균 시정률 순위</strong>에서는 리콜 발생 시 얼마나 책임감 있게 조치를 완료했는지 볼 수 있습니다.</li>
                </ul>
                <p>시정률이 높은 브랜드는 사후 관리가 잘 되는 브랜드라고 판단할 수 있습니다.</p>
              </div>
            </div>

            <div className="faq-item">
              <h3>Q. 📈 리콜 이력이 많은 차는 무조건 나쁜 차인가요?</h3>
              <div className="faq-answer">
                <p><strong>그렇지 않습니다. 리콜이 많다는 것은 2가지 의미가 있습니다.</strong></p>
                <ol>
                  <li>해당 차량에 결함이 많다. (부정적)</li>
                  <li>제조사가 사소한 결함도 숨기지 않고 <strong>적극적으로 리콜하여 고객에게 알린다.</strong> (긍정적)</li>
                </ol>
                <p>
                  단순히 리콜 건수만 보지 마시고, <strong>"시정률"이 높은지</strong> (조치를 잘 해주는지)를 함께 확인하는 것이 중요합니다.
                </p>
              </div>
            </div>

            <div className="faq-item">
              <h3>Q. 📝 제가 찾는 모델이나 리콜 데이터가 없으면 어떻게 해야 하나요?</h3>
              <div className="faq-answer">
                <p>
                  이 앱의 데이터는 `sql/load_data_from_excel.py`로 적재된 데이터를 기반으로 합니다.
                </p>
                <p>
                  만약 데이터에 오류가 있거나, 누락된 모델이 있다고 생각되시면, <strong>[✉️ 개인 문의하기]</strong> 탭을 통해 팀장에게 직접 문의하시거나 GitHub 이슈로 제보해주시면 감사하겠습니다.
                </p>
              </div>
            </div>
          </section>
        </div>
      )}

      {activeTab === 'contact' && (
        <div className="contact-content">
          <section className="contact-section">
            <h2>프로젝트 팀에게 문의하기</h2>
            <p>
              이 프로젝트의 기능, 코드, 데이터 등에 대해 궁금한 점이 있으신가요?
            </p>
            <p>
              가장 좋은 방법은 <strong>GitHub 리포지토리의 'Issues' 탭</strong>에 질문을 남겨주시는 것입니다.
              팀원들이 확인하고 답변을 드릴 수 있으며, 다른 사용자들과도 논의를 공유할 수 있습니다.
            </p>
            <a
              href="https://github.com/skn-ai22-251029/SKN22-1st-4Team/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="link-button"
            >
              GitHub Issues 바로가기
            </a>
          </section>

          <hr className="section-divider" />

          <section className="contact-section">
            <h2>팀장(장완식)에게 직접 연락하기</h2>
            <div className="contact-info-box">
              <p><strong>이메일:</strong> skn22@skn22</p>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}

export default FAQ
