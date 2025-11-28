import React from 'react';
import { Search, Bell, Settings } from 'lucide-react'; // Example Lucide icons
import { logout } from '../utils/auth'; // Assuming logout functionality is needed here

const Header = () => {
  // Placeholder for user avatar - could be an image or initials
  const UserAvatar = () => (
    <div
      className="user-avatar"
      style={{ width: '35px', height: '35px', background: 'linear-gradient(135deg, #00c896, #0099cc)' }}
    ></div>
  );

  return (
    <div className="header">
      <div className="header-left">
        <input type="text" className="header-search" placeholder="Search..." />
      </div>
      <div className="header-right">
        <button className="icon-btn">
          <Settings size={20} />
        </button>
        <button className="icon-btn notification-badge">
          <Bell size={20} />
          {/* The content for the badge is handled by CSS ::after pseudo-element */}
        </button>
        <UserAvatar />
        <button className="btn" onClick={logout}>Logout</button> {/* Added logout button here */}
      </div>
    </div>
  );
};

export default Header;
