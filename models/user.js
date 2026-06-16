import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    age: { type: Number, required: true },
    phone: { type: String, required: false },
    password: String,
    role: {
      type: String,
      enum: ["customer", "seller", "admin"],
      default: "customer",
      lowercase: true,
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;

