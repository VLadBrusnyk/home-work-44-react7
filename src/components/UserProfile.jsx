import React from 'react';
import { useAppContext } from '../context/AppContext';
import UserDetails from './UserDetails';

// Компонент профілю користувача (рівень 2 вкладеності)
const UserProfile = React.memo(({ userId }) => {
  const { users, theme, removeUser } = useAppContext();
  
  const user = users.find((u) => u.id === userId);

  if (!user) return null;

  const cardStyle = {
    backgroundColor: theme === 'light' ? '#f5f5f5' : '#3d3d3d',
    color: theme === 'light' ? '#333333' : '#ffffff',
    padding: '15px',
    margin: '10px 0',
    borderRadius: '8px',
    border: theme === 'light' ? '1px solid #e0e0e0' : '1px solid #555555',
  };

  const buttonStyle = {
    backgroundColor: '#ff4444',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '4px',
    cursor: 'pointer',
    marginTop: '10px',
  };

  return (
    <div style={cardStyle}>
      <h3>👤 {user.name}</h3>
      <UserDetails userId={userId} />
      <button 
        style={buttonStyle} 
        onClick={() => removeUser(userId)}
      >
        Видалити користувача
      </button>
    </div>
  );
});

UserProfile.displayName = 'UserProfile';

export default UserProfile;
