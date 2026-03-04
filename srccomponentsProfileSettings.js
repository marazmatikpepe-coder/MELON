import React, { useState } from 'react';

const ProfileSettings = ({ user, onUpdate }) => {
  const [mode, setMode] = useState('color'); // color, sticker, image
  const colors = ['#22c55e', '#ef4444', '#3b82f6', '#eab308'];
  const stickers = ['🍈', '🍉', '🐸', '🌵'];

  const handleUpdate = (type, value) => {
    // Здесь должен быть запрос к API на обновление профиля
    onUpdate({ ...user, avatar: { type, value } });
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-lg">
      <h3 className="font-bold text-melon-900 mb-2">Настройка аватара</h3>
      <div className="flex gap-2 mb-4">
        <button onClick={() => setMode('color')} className="text-xs bg-gray-100 p-2 rounded">Цвет</button>
        <button onClick={() => setMode('sticker')} className="text-xs bg-gray-100 p-2 rounded">Стикер</button>
        <button onClick={() => setMode('image')} className="text-xs bg-gray-100 p-2 rounded">Фото</button>
      </div>

      {mode === 'color' && (
        <div className="flex gap-2">
          {colors.map(c => (
            <div key={c} onClick={() => handleUpdate('color', c)} className="w-8 h-8 rounded-full cursor-pointer border-2 border-white shadow-sm" style={{ backgroundColor: c }} />
          ))}
        </div>
      )}

      {mode === 'sticker' && (
        <div className="flex gap-2 text-2xl">
          {stickers.map(s => (
            <button key={s} onClick={() => handleUpdate('sticker', s)}>{s}</button>
          ))}
        </div>
      )}
      
      {mode === 'image' && (
         <input type="file" className="text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-melon-50 file:text-melon-700 hover:file:bg-melon-100"/>
      )}
    </div>
  );
};
export default ProfileSettings;