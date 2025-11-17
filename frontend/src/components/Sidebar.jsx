import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Sidebar.css'

function Sidebar() {
  const location = useLocation()

  const menuItems = [
    { path: '/', label: '🏠 Home', exact: true },
    { path: '/about', label: '📋 프로젝트소개', exact: false },
    { path: '/search', label: '🔍 상세검색', exact: false },
    { path: '/report', label: '📊 분석리포트', exact: false },
    { path: '/parts', label: '🔧 부품사전', exact: false },
    { path: '/faq', label: '❓ FAQ&문의', exact: false },
  ]

  const isActive = (path, exact) => {
    if (exact) {
      return location.pathname === path
    }
    return location.pathname.startsWith(path)
  }

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        <ul className="sidebar-menu">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`sidebar-link ${isActive(item.path, item.exact) ? 'active' : ''}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar

