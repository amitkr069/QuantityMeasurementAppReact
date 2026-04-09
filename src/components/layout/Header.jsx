import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <div className="profile-pic">
        <img 
          src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
          alt="User profile" 
        />
      </div>
    </header>
  );
};

export default Header;