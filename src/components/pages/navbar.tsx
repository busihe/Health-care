import { Search, Moon, Bell } from 'lucide-react';

interface NavbarProps {
  userName?: string;
  userRole?: string;
  notificationCount?: number;
}

export function Navbar({ 
  userName = 'Admin User', 
  userRole = 'Administrator',
  notificationCount = 0 
}: NavbarProps) {
  return (
    <div className="bg-white relative h-[65px] border-b border-[rgba(0,0,0,0.1)] flex items-center px-6 gap-6">
      {/* Search Input */}
      <div className="relative flex-1 max-w-[436px]">
        <div className="bg-[#f5f6f8] h-[36px] rounded-[8px] relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-[16px] text-[#717182]" strokeWidth={1.33} />
          <input
            type="text"
            placeholder="Search hospitals, doctors, reports..."
            className="w-full h-full bg-transparent pl-10 pr-4 text-[12.7px] text-[#717182] placeholder:text-[#717182] outline-none"
          />
        </div>
      </div>

      {/* Right Side Actions */}
      <div className="ml-auto flex items-center gap-4">
        {/* Dark Mode Toggle */}
        <button className="size-[36px] rounded-[14px] flex items-center justify-center hover:bg-gray-50 transition-colors">
          <Moon className="size-[16px] text-[#0a0a0a]" strokeWidth={1.33} />
        </button>

        {/* Notifications */}
        <button className="size-[36px] rounded-[14px] flex items-center justify-center hover:bg-gray-50 transition-colors relative">
          <Bell className="size-[16px] text-[#0a0a0a]" strokeWidth={1.33} />
          {notificationCount > 0 && (
            <div className="absolute top-2 right-2 bg-[#007bff] rounded-full size-[8px]" />
          )}
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3">
          <div className="bg-[#007bff] rounded-full size-[36px] flex items-center justify-center">
            <span className="text-white text-[15.5px] leading-[24px]">AD</span>
          </div>
          <div className="flex flex-col">
            <p className="text-neutral-950 text-[12.2px] leading-[19.5px]">{userName}</p>
            <p className="text-[#717182] text-[10.3px] leading-[16.5px]">{userRole}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
