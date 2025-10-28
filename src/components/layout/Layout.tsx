import { Sidebar } from '../pages/sidebar';
import { Navbar } from '../pages/navbar';
import { Outlet } from 'react-router-dom'; // 👈 import Outlet from react-router-dom

export function Layout() {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#f5f6f8]">
      {/* Sidebar - Fixed on the left */}
      <Sidebar activeItem="dashboard" />

      {/* Main content area */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Navbar - Fixed at the top */}
        <Navbar
          userName="Admin User"
          userRole="Administrator"
          notificationCount={3}
        />

        {/* Page content - Scrollable */}
        <main className="flex-1 overflow-auto p-6">
          {/* 👇 This renders nested route components */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}
