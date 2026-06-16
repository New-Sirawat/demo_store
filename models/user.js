import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: { type: Number, required: true },
    phone: { type: String, required: false },
    password: String
})


const User = mongoose.model("User", userSchema)

export default User;
