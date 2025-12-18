import React from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const NavigationHeader = ({ 
  userName = 'User', 
  userRole = 'Student',
  onLogout,
  onMenuToggle,
  showMobileMenu = true
}) => {
  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
  };

  const handleMenuToggle = () => {
    if (onMenuToggle) {
      onMenuToggle();
    }
  };

  return (
    <header className="app-header">
      <div className="app-header-content">
        <div className="app-header-left">
          {showMobileMenu && (
            <button
              onClick={handleMenuToggle}
              className="mobile-menu-button"
              aria-label="Toggle navigation menu"
            >
              <Icon name="Menu" size={20} />
            </button>
          )}
        </div>

        <div className="app-header-right">
          <div className="app-header-user">
            <div className="app-header-user-info">
              <span className="app-header-user-name">{userName}</span>
              <span className="app-header-user-role">{userRole}</span>
            </div>
            <Icon name="User" size={20} color="var(--color-muted-foreground)" />
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={handleLogout}
            iconName="LogOut"
            iconSize={20}
            aria-label="Logout"
          />
        </div>
      </div>
    </header>
  );
};

export default NavigationHeader;