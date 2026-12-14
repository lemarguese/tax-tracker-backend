  const { Schema, model } = require('mongoose');

  const UserSchema = new Schema(
      {
          email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 254 },
          name: { type: String, trim: true, default: '', maxlength: 100 },
          password: { type: String, required: true, select: false },
      },
      { timestamps: true },
  );

export default model('User', UserSchema);
