import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';

export default function Layout({ children }){
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    try{
      const stored = localStorage.getItem('sidebarCollapsed');
      if (stored !== null) setCollapsed(stored === 'true');
    }catch(e){/* ignore */}
  }, []);

  const toggle = () => {
    setCollapsed(c => {
      const next = !c;
      try{ localStorage.setItem('sidebarCollapsed', next); }catch(e){}
      return next;
    });
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      <Sidebar collapsed={collapsed} onToggle={toggle} mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <main className="flex-1 p-6">
        <div className="mb-4 md:hidden">
          <button onClick={() => setMobileOpen(true)} className="px-3 py-2 bg-blue-600 text-white rounded">Open menu</button>
        </div>
        {children}
      </main>
    </div>
  );
}
