import React, { useState } from 'react';
import axios from 'axios';

const Auth = ({ onLogin }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ username: '', firstName: '', lastName: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isRegister ? '/api/register' : '/api/login';
    try {
      const { data } = await axios.post(`http://localhost:3001${endpoint}`, formData);
      onLogin(data);
    } catch (err) {
      alert("Ошибка!");
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-melon-100 to-melon-400 items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-96">
        <h1 className="text-3xl font-bold text-melon-600 mb-6 text-center">Melon 🍈</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {isRegister && (
            <>
              <input placeholder="Имя" className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-melon-500" onChange={e => setFormData({...formData, firstName: e.target.value})} />
              <input placeholder="Фамилия (необязательно)" className="p-3 border rounded-lg" onChange={e => setFormData({...formData, lastName: e.target.value})} />
            </>
          )}
          <input placeholder="Юзернейм (@username)" className="p-3 border rounded-lg" onChange={e => setFormData({...formData, username: e.target.value})} />
          <input type="password" placeholder="Пароль" className="p-3 border rounded-lg" onChange={e => setFormData({...formData, password: e.target.value})} />
          
          <button className="bg-melon-500 text-white py-3 rounded-lg font-bold hover:bg-melon-600 transition">
            {isRegister ? "Создать аккаунт" : "Войти"}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-600 cursor-pointer hover:underline" onClick={() => setIsRegister(!isRegister)}>
          {isRegister ? "Уже есть аккаунт? Войти" : "Нет аккаунта? Регистрация"}
        </p>
      </div>
    </div>
  );
};

export default Auth;