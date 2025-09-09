import React, { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';

function IconHome() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9.75L12 3l9 6.75V21a.75.75 0 0 1-.75.75H3.75A.75.75 0 0 1 3 21V9.75z"></path></svg>
  );
}

function IconDashboard(){
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 13h8V3H3v10zM13 21h8v-8h-8v8zM13 10h8V3h-8v7zM3 21h8v-6H3v6z"></path></svg>
  );
}

export default function Sidebar({ collapsed = false, onToggle = () => {}, mobileOpen = false, onCloseMobile = () => {} }) {
  const linkBase = 'flex items-center gap-3 p-3 rounded transition-colors text-gray-700 hover:bg-gray-100 relative';
  const active = 'bg-blue-50 text-blue-700 font-semibold';
  const overlayRef = useRef(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const overlay = overlayRef.current;
    const previous = document.activeElement;
    const focusable = overlay ? overlay.querySelectorAll('a,button,input,textarea,select,[tabindex]:not([tabindex="-1"])') : null;
    const focusableArr = focusable ? Array.from(focusable) : [];
    if (focusableArr.length) focusableArr[0].focus();

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        onCloseMobile();
      }
      if (e.key === 'Tab') {
        if (!focusableArr.length) {
          e.preventDefault();
          return;
        }
        const idx = focusableArr.indexOf(document.activeElement);
        if (e.shiftKey) {
          if (idx === 0) { focusableArr[focusableArr.length - 1].focus(); e.preventDefault(); }
        } else {
          if (idx === focusableArr.length - 1) { focusableArr[0].focus(); e.preventDefault(); }
        }
      }
    };

    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('keydown', handleKey);
      try { previous?.focus(); } catch(e){}
    };
  }, [mobileOpen, onCloseMobile]);

  const renderLabel = (label) => (
    <span className={`truncate transition-opacity duration-200 ${collapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100 w-auto'}`}>{label}</span>
  );

  // Tooltip when collapsed
  const Tooltip = ({ text }) => (
    <div className="absolute left-full ml-2 hidden group-hover:block bg-black text-white text-xs rounded px-2 py-1 whitespace-nowrap">
      {text}
    </div>
  );

  return (
    <>
      {/* Desktop/large */}
      <aside className={`hidden md:flex h-screen bg-white shadow-sm border-r ${collapsed ? 'w-20' : 'w-64'} transition-all duration-200 flex-col`} aria-label="Sidebar">
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center bg-gradient-to-tr from-blue-600 to-indigo-500 text-white rounded-md w-10 h-10">
              <span className="font-bold">P</span>
            </div>
            {!collapsed && <div className="text-lg font-bold">Project</div>}
          </div>

          <button onClick={onToggle} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} className="text-gray-600 hover:bg-gray-100 p-1 rounded">
            <svg className={`w-5 h-5 transform transition-transform ${collapsed ? '' : 'rotate-180'}`} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M6.293 9.293a1 1 0 011.414 0L10 11.586l2.293-2.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-2 py-4">
          <ul className="space-y-1">
            <li className="group">
              <NavLink to="/home" className={({isActive}) => `${linkBase} ${isActive ? active : ''}`} title="Home">
                <IconHome />
                {renderLabel('Home')}
                {collapsed && <Tooltip text="Home" />}
              </NavLink>
            </li>

            <li className="group">
              <NavLink to="/dashboard" className={({isActive}) => `${linkBase} ${isActive ? active : ''}`} title="Dashboard">
                <IconDashboard />
                {renderLabel('Dashboard')}
                {collapsed && <Tooltip text="Dashboard" />}
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="px-3 py-4 border-t">
          <NavLink to="/profile" className="flex items-center gap-3 p-2 rounded hover:bg-gray-100">
            <div className="bg-gray-200 rounded-full w-10 h-10 flex items-center justify-center text-gray-700">U</div>
            {!collapsed ? (
              <div>
                <div className="text-sm font-medium">user</div>
                <div className="text-xs text-gray-500">View profile</div>
              </div>
            ) : (
              <div className="text-xs text-gray-500">user</div>
            )}
          </NavLink>
        </div>
      </aside>

      {/* Mobile overlay */}
      <div className={`md:hidden fixed inset-0 z-40 ${mobileOpen ? '' : 'pointer-events-none'}`} aria-hidden={!mobileOpen}>
        <div className={`absolute inset-0 bg-black opacity-40 transition-opacity ${mobileOpen ? 'opacity-40' : 'opacity-0'}`} onClick={onCloseMobile}></div>
        <aside ref={overlayRef} role="dialog" aria-modal="true" aria-label="Mobile menu" className={`absolute left-0 top-0 bottom-0 bg-white w-64 shadow-lg transform transition-transform ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="flex items-center justify-between px-4 py-3 border-b">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center bg-gradient-to-tr from-blue-600 to-indigo-500 text-white rounded-md w-10 h-10">
                <span className="font-bold">P</span>
              </div>
              <div className="text-lg font-bold">Project</div>
            </div>
            <button onClick={onCloseMobile} className="text-gray-600 p-1 rounded">Close</button>
          </div>

          <nav className="px-2 py-4">
            <ul className="space-y-1">
              <li>
                <NavLink to="/home" className={({isActive}) => `${linkBase} ${isActive ? active : ''}`} onClick={onCloseMobile}>Home</NavLink>
              </li>
              <li>
                <NavLink to="/dashboard" className={({isActive}) => `${linkBase} ${isActive ? active : ''}`} onClick={onCloseMobile}>Dashboard</NavLink>
              </li>
            </ul>
          </nav>
          <div className="px-3 py-4 border-t">
            <NavLink to="/profile" className="flex items-center gap-3 p-2 rounded hover:bg-gray-100" onClick={onCloseMobile}>
              <div className="bg-gray-200 rounded-full w-10 h-10 flex items-center justify-center text-gray-700">U</div>
              <div>
                <div className="text-sm font-medium">user</div>
                <div className="text-xs text-gray-500">View profile</div>
              </div>
            </NavLink>
          </div>
        </aside>
      </div>
    </>
  );
}


