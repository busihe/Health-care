import { LayoutDashboard, Building2, Users, BarChart3, FileText, Settings, type LucideIcon } from 'lucide-react';
import { NavLink } from 'react-router-dom';

interface SidebarProps {
  activeItem?: string;
}

interface MenuItem {
  id: string;
  label: string;
  icon: LucideIcon;
}

// eslint-disable-next-line no-empty-pattern
export function Sidebar({ }: SidebarProps) {
  const menuItems: MenuItem[] = [
    { id: 'dashboard', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'hospitals', label: 'Hospitals', icon: Building2 },
    { id: 'profiles', label: 'Profiles', icon: Users },
    { id: 'analytics', label: 'Performance Analytics', icon: BarChart3 },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="bg-white relative h-full w-[256px] border-r border-black/10">
      {/* Header Section */}
      <div className="h-[92.5px] border-b border-black/10 px-4 flex items-center gap-3">
        <div className="bg-[#007bff] rounded-[14px] size-[40px] flex items-center justify-center flex-shrink-0">
          <svg className="size-[24px]" fill="none" viewBox="0 0 24 24">
            <path d="M10 12H14" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            <path d="M10 8H14" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            <path d="M14 21V18C14 17.4696 13.7893 16.9609 13.4142 16.5858C13.0391 16.2107 12.5304 16 12 16C11.4696 16 10.9609 16.2107 10.5858 16.5858C10.2107 16.9609 10 17.4696 10 18V21" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            <path d="M6 10H4C3.46957 10 2.96086 10.2107 2.58579 10.5858C2.21071 10.9609 2 11.4696 2 12V19C2 19.5304 2.21071 20.0391 2.58579 20.4142C2.96086 20.7893 3.46957 21 4 21H20C20.5304 21 21.0391 20.7893 21.4142 20.4142C21.7893 20.0391 22 19.5304 22 19V9C22 8.46957 21.7893 7.96086 21.4142 7.58579C21.0391 7.21071 20.5304 7 20 7H18" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            <path d="M6 21V5C6 4.46957 6.21071 3.96086 6.58579 3.58579C6.96086 3.21071 7.46957 3 8 3H16C16.5304 3 17.0391 3.21071 17.4142 3.58579C17.7893 3.96086 18 4.46957 18 5V21" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-neutral-950 text-[14.6px] leading-[24px]">TeleMed</p>
          <p className="text-[#717182] text-[12.3px] leading-[19.5px]">Admin Portal</p>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="px-4 py-4 flex flex-col gap-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              to={`/${item.id === 'dashboard' ? '' : item.id}`}
              key={item.id}
              className={({ isActive }) => `
                h-[48px] rounded-[14px] flex items-center gap-3 px-4 transition-colors
                ${isActive
                  ? 'bg-[#e6f0fa] text-[#007bff]'
                  : 'text-[#717182] hover:bg-gray-50'}
              `}
            >
              <Icon className="size-[20px]" strokeWidth={1.67} />
              <span className="text-[14.6px] leading-[24px]">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
