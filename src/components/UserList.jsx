import React from 'react';
import { useAppContext } from '../context/AppContext';
import UserProfile from './UserProfile';

// Компонент списку користувачів (рівень 1 вкладеності)
const UserList = React.memo(() => {
  const { users, theme } = useAppContext();

  const listStyle = {
    backgroundColor: theme === 'light' ? '#ffffff' : '#2d2d2d',
    color: theme === 'light' ? '#333333' : '#ffffff',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  };

  return (
    <div style={listStyle}>
      <h2>📋 Список користувачів</h2>
      <p>Кількість користувачів: {users.length}</p>
      <div>
        {users.map((user) => (
          <UserProfile key={user.id} userId={user.id} />
        ))}
      </div>
    </div>
  );
});

UserList.displayName = 'UserList';

export default UserList;
