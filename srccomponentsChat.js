import React, { useState, useEffect } from 'react';
import { FaPaperclip, FaVideo, FaPhone } from 'react-icons/fa';

const Chat = ({ socket, user, room }) => {
  const [currentMessage, setCurrentMessage] = useState("");
  const [messageList, setMessageList] = useState([]);
  const [file, setFile] = useState(null);

  const sendMessage = async () => {
    if (currentMessage !== "" || file) {
      const messageData = {
        room: room,
        author: user.username,
        message: currentMessage,
        file: file, // В реальности здесь нужно сначала загрузить файл на сервер и передать URL
        time: new Date(Date.now()).getHours() + ":" + new Date(Date.now()).getMinutes(),
      };
      await socket.emit("send_message", messageData);
      setMessageList((list) => [...list, messageData]);
      setCurrentMessage("");
      setFile(null);
    }
  };

  useEffect(() => {
    socket.on("receive_message", (data) => {
      setMessageList((list) => [...list, data]);
    });
  }, [socket]);

  return (
    <div className="flex flex-col h-full bg-melon-50">
      {/* Header */}
      <div className="h-16 bg-white shadow flex items-center justify-between px-6">
        <div className="font-bold text-melon-900 text-lg">Группа / Чат</div>
        <div className="flex gap-4 text-melon-600">
          <button><FaPhone /></button>
          <button><FaVideo /></button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-scroll p-4">
        {messageList.map((msg, idx) => (
          <div key={idx} className={`flex mb-2 ${msg.author === user.username ? "justify-end" : "justify-start"}`}>
            <div className={`p-3 rounded-xl max-w-xs ${msg.author === user.username ? "bg-melon-500 text-white" : "bg-white text-gray-800 shadow"}`}>
              {/* Логика отображения файлов */}
              {msg.file && <div className="text-xs italic bg-black/10 p-1 rounded mb-1">Файл прикреплен</div>}
              <p>{msg.message}</p>
              <span className="text-xs opacity-70 block text-right mt-1">{msg.time}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="h-16 bg-white p-2 flex items-center gap-2">
        <label className="cursor-pointer text-melon-500 hover:bg-melon-50 p-2 rounded-full">
            <FaPaperclip />
            <input type="file" className="hidden" onChange={(e) => setFile(e.target.files[0])}/>
        </label>
        <input 
          type="text" 
          value={currentMessage}
          placeholder="Написать сообщение..." 
          className="flex-1 bg-gray-100 rounded-full px-4 py-2 focus:outline-none focus:ring-1 focus:ring-melon-400"
          onChange={(e) => setCurrentMessage(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage} className="bg-melon-500 text-white px-4 py-2 rounded-full font-bold hover:bg-melon-600">
          ➤
        </button>
      </div>
    </div>
  );
};
export default Chat;