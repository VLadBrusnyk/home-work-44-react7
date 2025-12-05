import React from 'react';
import { useAppContext } from '../context/AppContext';

// Компонент деталей користувача (рівень 3 вкладеності)
// Демонструє отримання даних з контексту на глибокому рівні вкладеності
const UserDetails = React.memo(({ userId }) => {
  const { users, theme } = useAppContext();
  
  const user = users.find((u) => u.id === userId);

  if (!user) return null;

  const detailsStyle = {
    backgroundColor: theme === 'light' ? '#e8e8e8' : '#4d4d4d',
    color: theme === 'light' ? '#555555' : '#cccccc',
    padding: '10px',
    borderRadius: '4px',
    marginTop: '10px',
    fontSize: '14px',
  };

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case 'Admin':
        return '#4CAF50';
      case 'Moderator':
        return '#2196F3';
      default:
        return '#9E9E9E';
    }
  };

  const badgeStyle = {
    display: 'inline-block',
    backgroundColor: getRoleBadgeColor(user.role),
    color: 'white',
    padding: '4px 8px',
    borderRadius: '12px',
    fontSize: '12px',
    marginLeft: '8px',
  };

  return (
    <div style={detailsStyle}>
      <p>📧 Email: {user.email}</p>
      <p>
        🔑 Роль: 
        <span style={badgeStyle}>{user.role}</span>
      </p>
    </div>
  );
});

UserDetails.displayName = 'UserDetails';

export default UserDetails;
