import { createContext, useContext, useState } from 'react';

// Значення за замовчуванням для контексту
const defaultValue = {
    users: [],
    theme: 'light',
    setTheme: () => { },
    addUser: () => { },
    removeUser: () => { },
};

// Створення контексту
export const AppContext = createContext(defaultValue);

// Хук для зручного використання контексту
export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};

// Провайдер контексту
export const AppProvider = ({ children }) => {
    const [users, setUsers] = useState([
        { id: 1, name: 'Олександр Петренко', email: 'alex@example.com', role: 'Admin' },
        { id: 2, name: 'Марія Іванова', email: 'maria@example.com', role: 'User' },
        { id: 3, name: 'Іван Коваленко', email: 'ivan@example.com', role: 'Moderator' },
        { id: 4, name: 'Анна Шевченко', email: 'anna@example.com', role: 'User' },
        { id: 5, name: 'Дмитро Бондаренко', email: 'dmytro@example.com', role: 'User' },
        { id: 6, name: 'Олена Мельник', email: 'olena@example.com', role: 'Moderator' },
        { id: 7, name: 'Василь Ткаченко', email: 'vasyl@example.com', role: 'User' },
        { id: 8, name: 'Наталія Кравченко', email: 'natalia@example.com', role: 'User' },
        { id: 9, name: 'Сергій Лисенко', email: 'serhii@example.com', role: 'Admin' },
        { id: 10, name: 'Юлія Павленко', email: 'yulia@example.com', role: 'User' },
    ]);

    const [theme, setTheme] = useState('light');

    const addUser = (user) => {
        setUsers((prevUsers) => [
            ...prevUsers,
            { ...user, id: Date.now() },
        ]);
    };

    const removeUser = (userId) => {
        setUsers((prevUsers) => prevUsers.filter((user) => user.id !== userId));
    };

    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    const value = {
        users,
        theme,
        setTheme,
        toggleTheme,
        addUser,
        removeUser,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
