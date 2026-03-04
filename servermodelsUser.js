const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  firstName: { type: String, required: true },
  lastName: { type: String, default: "" },
  password: { type: String, required: true },
  // Настройки профиля
  avatar: {
    type: { type: String, enum: ['image', 'color', 'sticker'], default: 'color' },
    value: { type: String, default: '#22c55e' } // Ссылка на фото или hex-код
  },
  banner: {
    type: { type: String, enum: ['image', 'color'], default: 'color' },
    value: { type: String, default: '#dcfce7' }
  },
}, { timestamps: true });

module.exports = mongoose.model("User", UserSchema);