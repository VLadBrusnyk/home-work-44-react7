import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

// Компонент форми додавання користувача
const AddUserForm = React.memo(() => {
  const { theme, addUser } = useAppContext();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('User');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() && email.trim()) {
      addUser({ name, email, role });
      setName('');
      setEmail('');
      setRole('User');
    }
  };

  const formStyle = {
    backgroundColor: theme === 'light' ? '#ffffff' : '#2d2d2d',
    color: theme === 'light' ? '#333333' : '#ffffff',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    marginBottom: '20px',
  };

  const inputStyle = {
    width: '100%',
    padding: '10px',
    marginBottom: '10px',
    borderRadius: '4px',
    border: theme === 'light' ? '1px solid #ddd' : '1px solid #555',
    backgroundColor: theme === 'light' ? '#ffffff' : '#3d3d3d',
    color: theme === 'light' ? '#333333' : '#ffffff',
    boxSizing: 'border-box',
  };

  const buttonStyle = {
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '4px',
    cursor: 'pointer',
    width: '100%',
  };

  return (
    <form style={formStyle} onSubmit={handleSubmit}>
      <h3>➕ Додати нового користувача</h3>
      <input
        type="text"
        placeholder="Ім'я"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={inputStyle}
        required
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={inputStyle}
        required
      />
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        style={inputStyle}
      >
        <option value="User">User</option>
        <option value="Moderator">Moderator</option>
        <option value="Admin">Admin</option>
      </select>
      <button type="submit" style={buttonStyle}>
        Додати користувача
      </button>
    </form>
  );
});

AddUserForm.displayName = 'AddUserForm';

export default AddUserForm;
