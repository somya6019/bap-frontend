import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Topbar.css';
import { Bell, LogOut, Mail, Menu, Search, User } from 'lucide-react';
import { useModal } from '../panels/useModal';

export const TopBar = ({ sidebarOpen, setSidebarOpen }) => {
  const navigate = useNavigate();
  // const { user, logout } = useAuth();
  const { showModal, ModalRenderer } = useModal();
  const handleLogout = async () => {
    const confirmed = await showModal({
      title: 'Confirm Logout',
      message: 'Are you sure you want to log out?',
      variant: 'danger',
      size: 'sm',
      confirmText: 'Yes, Logout',
      cancelText: 'Cancel',
    });

    if (confirmed) {
      // logout();
      navigate('/', { replace: true });
    }
  };

  return (
    <>
      { <ModalRenderer /> }
      <div className="topbar">
        <div className="topbar-left">
          <button className="menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu size={18} />
          </button>
          <div className="topbar-brand">BAP</div>
        </div>
        <div className="topbar-right">
          <button className="topbar-icon">
            <Search size={16} />
          </button>
          <button className="topbar-icon">
            <Bell size={16} />
          </button>
          <button className="topbar-icon">
            <Mail size={16} />
          </button>
          <div className="user-dropdown">
            <button className="user-button">
              <User size={16} />
              <span className="user-name">XYZ</span>
            </button>
            <div className="c-dropdown-menu">
              <div className="c-dropdown-header">
                <p className="dropdown-name">XYZ</p>
                <p className="dropdown-email">XYZ</p>
              </div>
              <div className="dropdown-divider"></div>
              <button className="c-dropdown-item">
                <User size={16} />
                Profile
              </button>
              <button className="c-dropdown-item" onClick={handleLogout}>
                <LogOut size={16} />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// export default TopHeader;


 
