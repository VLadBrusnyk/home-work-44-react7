import { useAppContext } from './context/AppContext';
import UserList from './components/UserList';
import ThemeToggle from './components/ThemeToggle';
import AddUserForm from './components/AddUserForm';
import './App.css';

function App() {
  const { theme } = useAppContext();

  const appStyle = {
    minHeight: '100vh',
    backgroundColor: theme === 'light' ? '#f0f0f0' : '#1a1a1a',
    color: theme === 'light' ? '#333333' : '#ffffff',
    padding: '20px 0',
    transition: 'all 0.3s ease',
  };

  const containerStyle = {
    width: '100%',
    margin: '0',
    padding: '0 20px',
    boxSizing: 'border-box',
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
    padding: '20px',
    backgroundColor: theme === 'light' ? '#ffffff' : '#2d2d2d',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  };

  return (
    <div style={appStyle}>
      <div style={containerStyle}>
        <header style={headerStyle}>
          <ThemeToggle />
        </header>
        <AddUserForm />
        <UserList />
      </div>
    </div>
  );
}

export default App;
